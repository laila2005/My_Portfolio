import type { Role } from '@/data/experience';

/** Turns the typed dates of each role into positions on a shared calendar. */

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const MONTH_YEAR =
  /\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\b\.?\s*(\d{4})?/gi;

/** Months counted from year 0. `end` is exclusive. */
export type Span = { start: number; end: number; ongoing: boolean };

/**
 * Reads "Nov 2025 – Present", "Aug 2025 – Oct 2025", "Jun – Aug 2026" and
 * "2 – 27 August 2026". Returns null when there is no month and year to place.
 */
export function readSpan(duration: string, today = new Date()): Span | null {
  const found = [...duration.matchAll(MONTH_YEAR)].map(match => ({
    month: MONTHS.indexOf(match[1].slice(0, 3).toLowerCase()),
    year: match[2] ? Number(match[2]) : null,
  }));
  if (!found.length) return null;
  const last = found[found.length - 1];
  const startYear = found[0].year ?? last.year;
  if (startYear === null) return null;

  const start = startYear * 12 + found[0].month;
  const ongoing = /\b(present|now|today|current)\b/i.test(duration);
  const end = ongoing ? today.getFullYear() * 12 + today.getMonth() + 1 : (last.year ?? startYear) * 12 + last.month + 1;
  return end > start ? { start, end, ongoing } : null;
}

export type MapRow = {
  /** Position of the role in the original list. */
  index: number;
  /** Fractions of the calendar's width; null when the dates could not be read. */
  bar: { from: number; to: number; ongoing: boolean } | null;
};

export type Tick = { at: number; label: string; major: boolean };

/** Rows run from the earliest start to the latest, so the bars step down the calendar. */
export function buildCareerMap(roles: Pick<Role, 'duration'>[], today = new Date()): { rows: MapRow[]; ticks: Tick[] } {
  const spans = roles.map(role => readSpan(role.duration, today));
  const known = spans.filter((span): span is Span => span !== null);
  if (!known.length) return { rows: roles.map((_, index) => ({ index, bar: null })), ticks: [] };

  const first = Math.min(...known.map(span => span.start));
  const last = Math.max(...known.map(span => span.end));
  const total = last - first;
  const place = (month: number) => (month - first) / total;

  const rows = spans
    .map((span, index) => ({ index, start: span?.start ?? Infinity, bar: span && { from: place(span.start), to: place(span.end), ongoing: span.ongoing } }))
    .sort((a, b) => (a.start === b.start ? a.index - b.index : a.start - b.start))
    .map(({ index, bar }) => ({ index, bar }));

  const step = [1, 2, 3, 6, 12, 24, 60].find(size => total / size <= 6) ?? 120;
  const ticks: Tick[] = [];
  for (let month = first; month < last; month++) {
    // Always label the start, then every `step` months; skip one that would touch the first label.
    if (month !== first && (month % step !== 0 || place(month) < 0.1)) continue;
    const major = month === first || month % 12 === 0;
    ticks.push({ at: place(month), major, label: major ? `${SHORT[month % 12]} ${Math.floor(month / 12)}` : SHORT[month % 12] });
  }
  return { rows, ticks };
}

export type RolePoint = { text: string; strong: boolean };

/**
 * The first line introduces the role and each later line is one point; a line
 * starting with * is shown in bold. Text without line breaks is split by sentence.
 */
export function readSummary(summary: string): { lead: string; points: RolePoint[] } {
  const text = summary.trim();
  const parts = /\n/.test(text) ? text.split(/\n+/) : text.match(/.+?[.!?](?=\s+[A-Z]|$)|.+$/g) ?? [];
  const [lead = '', ...rest] = parts.map(part => part.trim()).filter(Boolean);
  return { lead, points: rest.map(line => ({ text: line.replace(/^\*\s*/, ''), strong: line.startsWith('*') })) };
}

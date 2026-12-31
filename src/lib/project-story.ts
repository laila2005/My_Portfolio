import dims from '@/data/image-dimensions.json';
import { storyPictures } from '@/data/story-pictures';
import type { Project } from '@/data/projects';

/** Decides which pictures open a project page, and which sit between its sections. */

const imageDimensions = dims as Record<string, { w: number; h: number } | undefined>;

export type Shot = NonNullable<Project['gallery']>[number];

export const sizeOf = (src: string) => imageDimensions[src];
export const isRemote = (src: string) => /^https?:\/\//i.test(src);
/** Logos need a light plate; a dark mark vanishes on the dark surface. */
export const isLogo = (src: string) => /logo|icon/i.test(src);

const ratioOf = (src: string) => {
  const size = sizeOf(src);
  return size ? size.w / size.h : null;
};
export const isPortrait = (src: string) => (ratioOf(src) ?? 1) < 0.8;

export type Hero =
  /** A row of phone screens. */
  | { kind: 'lineup'; shots: Shot[] }
  /** One picture from edge to edge; only for large, wide pictures. */
  | { kind: 'wide'; shot: Shot }
  /** One picture shown whole, on the purple band. */
  | { kind: 'framed'; shot: Shot }
  /** No pictures of its own, so the demo video opens the page. */
  | { kind: 'video' }
  | null;

export function pickHero(project: Project): Hero {
  const gallery = project.gallery ?? [];
  const phones = gallery.filter(shot => isPortrait(shot.src));
  if (phones.length >= 5 && phones.length === gallery.length) {
    // Skip the splash screen when there are enough real screens to show.
    const pool = phones.length > 5 ? phones.slice(1) : phones;
    const step = (pool.length - 1) / 4;
    return { kind: 'lineup', shots: [0, 1, 2, 3, 4].map(i => pool[Math.round(i * step)]) };
  }
  if (gallery.length === 0 && project.video) return { kind: 'video' };
  const shot = gallery[0] ?? (project.image ? { src: project.image, alt: `${project.title} cover` } : null);
  if (!shot) return null;
  const size = sizeOf(shot.src);
  const wide = size && size.w >= 1600 && size.w / size.h > 1.5 && size.w / size.h < 2.4;
  return { kind: wide ? 'wide' : 'framed', shot };
}

/** Groups pictures into rows of similar shapes: up to three phone screens, or two wide pictures. */
function toRows(shots: Shot[]): Shot[][] {
  const rows: Shot[][] = [];
  for (const shot of shots) {
    const row = rows[rows.length - 1];
    const ratio = ratioOf(shot.src);
    const first = row ? ratioOf(row[0].src) : null;
    const similar = ratio !== null && first !== null && Math.max(ratio, first) / Math.min(ratio, first) < 1.25;
    if (row && similar && row.length < (isPortrait(shot.src) ? 3 : 2)) row.push(shot);
    else rows.push([shot]);
  }
  return rows;
}

/** Rows of pictures to show after each section, by section index. */
export function placePictures(project: Project, hero: Hero): Shot[][][] {
  const sections = project.sections ?? [];
  const gallery = project.gallery ?? [];
  const placed: Shot[][][] = sections.map(() => []);
  if (sections.length === 0) return placed;

  const plan = storyPictures[project.slug];
  if (plan && sections.some(section => plan[section.heading])) {
    sections.forEach((section, i) => {
      const shots = (plan[section.heading] ?? []).flatMap(name => gallery.find(shot => shot.src.endsWith(`/${name}.webp`)) ?? []);
      placed[i] = toRows(shots);
    });
    return placed;
  }

  // No plan for this project: spread the pictures evenly through the story.
  const used = hero && 'shot' in hero ? hero.shot.src : null;
  const rows = toRows(gallery.filter(shot => shot.src !== used));
  rows.forEach((row, i) => {
    const at = Math.floor(((i + 0.5) * sections.length) / rows.length);
    placed[Math.min(at, sections.length - 1)].push(row);
  });
  return placed;
}

/** "Heroes of Egypt – Open-World Game" becomes a big name and a smaller line under it. */
export function splitTitle(title: string): [string, string | undefined] {
  const [name, ...rest] = title.split(/\s[–—]\s/);
  return [name, rest.length ? rest.join(' – ') : undefined];
}

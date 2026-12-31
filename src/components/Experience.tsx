import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import * as Tabs from '@radix-ui/react-tabs';
import { Mail, PlayCircle } from 'lucide-react';
import { m as motion, useReducedMotion } from 'framer-motion';
import type { Role } from '@/data/experience';
import type { Project } from '@/data/projects';
import { useProjects, useRoles } from '@/hooks/useContent';
import { buildCareerMap, readSummary, type MapRow } from '@/lib/career-map';
import { splitTitle } from '@/lib/project-story';
import { trackEvent } from '@/lib/track';
import InkUnderline from './InkUnderline';

const MAIL_BODY =
  'Hi Laila,\n\nI watched the LM-MS demo and would like more details.\n\nName / company:\nWhy I am asking:\n';

/** White text stays readable on each of these, in light and dark mode. */
const BAR_COLOURS = ['#6d28d9', '#b83f79', '#4658cf'];

/** A fully clipped bar never counts as "in view", so the whole calendar triggers this instead. */
const barReveal = { hidden: { clipPath: 'inset(0 100% 0 0)' }, shown: { clipPath: 'inset(0 0% 0 0)' } };

const percent = (fraction: number) => `${fraction * 100}%`;
const focusRing =
  'outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background';

/** One role as a bar on the calendar. The name sits above the bar on phones, and in or beside it on wider screens. */
const MapBar = ({ role, row }: { role: Role; row: MapRow }) => {
  const { bar } = row;
  const roomInside = bar !== null && bar.to - bar.from >= 0.35;
  const nameAfter = bar === null || bar.to <= 0.6;
  const name = 'whitespace-nowrap font-poppins font-semibold text-heading';

  return (
    <Tabs.Trigger
      value={String(row.index)}
      aria-label={`${role.company}, ${role.duration}`}
      className={`group relative block w-full rounded-xl pt-7 text-left md:pt-0 ${focusRing}`}
      style={{ '--bar': BAR_COLOURS[row.index % BAR_COLOURS.length] } as CSSProperties}
    >
      <span
        className={`absolute top-0 text-[15px] md:hidden ${name}`}
        style={bar && bar.from > 0.45 ? { right: percent(1 - Math.max(bar.to, 0.99)) } : { left: percent(bar?.from ?? 0) }}
      >
        {role.company}
      </span>
      <span className="relative block h-10 md:h-14">
        {bar && (
          <motion.span
            className="absolute inset-y-0 block"
            style={{ left: percent(bar.from), width: percent(bar.to - bar.from) }}
            variants={barReveal}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span
              className={`flex h-full items-center bg-[color-mix(in_srgb,var(--bar)_38%,hsl(var(--surface)))] text-heading transition-colors duration-200 group-hover:bg-[var(--bar)] group-hover:text-white group-data-[state=active]:bg-[var(--bar)] group-data-[state=active]:text-white ${
                bar.ongoing ? 'rounded-l-xl [clip-path:polygon(0_0,calc(100%-18px)_0,100%_50%,calc(100%-18px)_100%,0_100%)]' : 'rounded-xl'
              }`}
            >
              {roomInside && <span className="hidden truncate px-5 font-poppins text-[17px] font-semibold md:block">{role.company}</span>}
            </span>
          </motion.span>
        )}
        {!roomInside && (
          <span
            className={`absolute inset-y-0 hidden items-center px-3.5 text-[17px] md:flex ${name}`}
            style={nameAfter ? { left: percent(bar?.to ?? 0) } : { right: percent(1 - (bar?.from ?? 0)) }}
          >
            {role.company}
          </span>
        )}
      </span>
    </Tabs.Trigger>
  );
};

const mat = 'mt-7 block rounded-2xl bg-[#d9ccf8] p-3 dark:bg-[#33265f] sm:p-5';
const matPicture = 'aspect-video h-auto w-full rounded-lg object-cover object-top shadow-[0_10px_30px_-8px_rgba(45,20,105,0.45)]';
const inlineLink = `rounded font-semibold text-primary hover:underline ${focusRing}`;

const DemoThumbnail = ({ role }: { role: Role }) => {
  const id = role.demoVideo?.match(/[\w-]{11}(?=$|[?&#])/)?.[0];
  if (!id) return null;
  return (
    <a
      href={role.demoVideo}
      onClick={() => trackEvent('lm_ms_demo_click')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch the ${role.project ?? role.company} demo video`}
      className={`group/shot relative ${mat} ${focusRing}`}
    >
      <img
        src={`https://i.ytimg.com/vi/${id}/hq720.jpg`}
        alt=""
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className={matPicture}
      />
      <span className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#6d28d9] shadow-lg transition-transform motion-safe:group-hover/shot:scale-110">
        <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6" fill="currentColor" aria-hidden="true">
          <path d="M6 3.5v17l14-8.5z" />
        </svg>
      </span>
    </a>
  );
};

/** Every project marked with this company, so new ones appear here without touching the role. */
const CompanyProjects = ({ company, projects }: { company: string; projects: Project[] }) => (
  <div className="mt-12">
    <h4 className="font-poppins text-xl font-bold text-heading">Projects at {company}</h4>
    <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map(project => (
        <li key={project.slug}>
          <Link to={`/projects/${project.slug}`} className={`group/project block rounded-2xl ${focusRing}`}>
            <span className="block overflow-hidden rounded-2xl border border-subtle" style={{ backgroundColor: project.imageBg }}>
              <img
                src={project.image}
                alt=""
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className={`aspect-video w-full ${project.imageFit === 'contain' ? 'object-contain' : 'object-cover'}`}
                style={{ objectPosition: project.imagePosition }}
              />
            </span>
            <span className="mt-3 block font-poppins text-[17px] font-semibold text-heading group-hover/project:text-primary">{splitTitle(project.title)[0]}</span>
            {project.tagline && <span className="mt-1 block font-inter text-[15px] leading-normal text-body">{project.tagline}</span>}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const RoleDetails = ({ role }: { role: Role }) => {
  const { lead, points } = readSummary(role.summary);
  return (
    <div className="grid gap-x-16 gap-y-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div>
        {role.logo && (
          <img src={role.logo} alt={`${role.company} logo`} loading="lazy" decoding="async" className="mb-5 h-[76px] w-auto max-w-[240px] rounded-xl border border-subtle object-contain" />
        )}
        <h3 className="text-balance font-poppins text-[26px] font-bold leading-tight tracking-tight text-heading lg:text-4xl lg:leading-tight">
          {role.title}
        </h3>
        <p className="mt-3 font-inter text-[17px] leading-relaxed text-body">
          {role.link ? (
            <a href={role.link} target="_blank" rel="noopener noreferrer" className={inlineLink}>
              {role.company}
            </a>
          ) : (
            <span className="font-semibold text-heading">{role.company}</span>
          )}
          {role.project && !role.demoVideo && (
            <span className="block">
              {role.projectLink ? (
                <a href={role.projectLink} target="_blank" rel="noopener noreferrer" className={inlineLink}>
                  {role.project}
                </a>
              ) : (
                role.project
              )}
            </span>
          )}
          <span className="block">
            {role.duration}
            {role.badge && `, ${role.badge.toLowerCase()}`}
          </span>
        </p>
        <DemoThumbnail role={role} />
        {role.demoVideo && role.project && <p className="mt-3 font-inter text-[14.5px] leading-normal text-body">Demo of the {role.project}</p>}
        {role.image && (
          <div className={mat}>
            <img src={role.image} alt={role.imageAlt ?? ''} loading="lazy" decoding="async" className={matPicture} />
          </div>
        )}
      </div>

      <div className="font-inter">
        <p className="text-pretty text-lg leading-normal text-heading sm:text-xl sm:leading-normal">{lead}</p>
        {points.length > 0 && (
          <ul className="mt-5">
            {points.map(point => (
              <li key={point.text} className={`border-t border-subtle py-3 text-[17px] leading-relaxed ${point.strong ? 'font-semibold text-heading' : 'text-body'}`}>
                {point.text}
              </li>
            ))}
          </ul>
        )}
        {role.tech.length > 0 && (
          <p className="border-t border-subtle pt-3 text-[15px] leading-relaxed text-body">
            <span className="font-semibold text-heading">Built with</span> {role.tech.join(', ')}
          </p>
        )}
        {role.demoVideo && (
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={role.demoVideo}
              onClick={() => trackEvent('lm_ms_demo_click')}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#6d28d9] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#5b21b6] ${focusRing}`}
            >
              <PlayCircle size={18} aria-hidden="true" />
              Watch the demo video
            </a>
            <a
              href={`mailto:laila.mohamed.fikry@gmail.com?subject=${encodeURIComponent('LM-MS details request')}&body=${encodeURIComponent(MAIL_BODY)}`}
              onClick={() => trackEvent('lm_ms_details_request')}
              className={`inline-flex items-center justify-center gap-2 rounded-xl border border-subtle px-5 py-3 text-[15px] font-semibold text-heading transition-colors hover:bg-surface-overlay ${focusRing}`}
            >
              <Mail size={18} aria-hidden="true" />
              Request details
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

const Experience = () => {
  // Built-in work history, replaced by the admin store's items when it has any.
  const roles = useRoles();
  const { projects } = useProjects();
  const still = useReducedMotion() ?? false;
  const [selected, setSelected] = useState('0');
  const { rows, ticks } = buildCareerMap(roles);
  // The store can hold fewer roles than the built-in list the page starts with.
  const active = Number(selected) < roles.length ? selected : '0';

  return (
    <section id="experience" className="relative overflow-hidden bg-surface py-24 transition-colors duration-500">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6 font-poppins text-4xl font-black tracking-tight text-heading sm:text-5xl lg:text-6xl"
          >
            Work <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">Experience</span>
          </motion.h2>
          <InkUnderline />
          <p className="mx-auto max-w-2xl font-inter text-lg text-body">
            My jobs on a real calendar. Pick a bar to read about that one.
          </p>
        </div>

        {roles.length > 0 && (
          <Tabs.Root value={active} onValueChange={setSelected} orientation="vertical">
            <motion.div
              className="relative pt-9"
              initial={still ? false : 'hidden'}
              whileInView="shown"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div aria-hidden="true" className="absolute inset-0 font-inter text-[13px] text-body">
                {ticks.map(tick => (
                  <span key={tick.at} className={`absolute inset-y-0 whitespace-nowrap border-l border-subtle pl-2 ${tick.major ? '' : 'max-md:hidden'}`} style={{ left: percent(tick.at) }}>
                    {tick.label}
                  </span>
                ))}
              </div>
              <Tabs.List aria-label="Jobs by date" className="relative grid gap-3 pb-5 md:gap-2.5">
                {rows.map(row => (
                  <MapBar key={row.index} role={roles[row.index]} row={row} />
                ))}
              </Tabs.List>
            </motion.div>

            <div className="border-t border-subtle pt-9 md:pt-11">
              {roles.map((role, index) => {
                const built = projects.filter(project => project.company?.trim().toLowerCase() === role.company.trim().toLowerCase());
                return (
                <Tabs.Content
                  key={index}
                  value={String(index)}
                  forceMount
                  className={`rounded-lg data-[state=inactive]:hidden ${focusRing}`}
                >
                  <RoleDetails role={role} />
                  {built.length > 0 && <CompanyProjects company={role.company} projects={built} />}
                </Tabs.Content>
                );
              })}
            </div>
          </Tabs.Root>
        )}
      </div>
    </section>
  );
};

export default Experience;

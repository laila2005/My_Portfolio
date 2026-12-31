import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { m as motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  ExternalLink,
  FileQuestion,
  Github,
  Lock,
  Mail,
  Play,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useProjects } from '@/hooks/useContent';
import type { Project } from '@/data/projects';
import PageLoader from '@/components/PageLoader';
import PhotoViewer from '@/components/PhotoViewer';
import ShareLinks from '@/components/ShareLinks';
import { trackEvent } from '@/lib/track';
import { screenshotProjects } from '@/data/story-pictures';
import { isLogo, isPortrait, isRemote, pickHero, placePictures, sizeOf, splitTitle, type Shot } from '@/lib/project-story';

/**
 * One project. Route: /projects/:slug
 *
 * Several of these repositories are private, so this page — not a GitHub link —
 * has to be the evidence. Everything it renders comes from src/data/projects.ts,
 * which carries the honesty contract: no fact appears here that was not already
 * published in this repo.
 *
 * `[[bracketed]]` markers inside section bodies render as a loud dashed-amber
 * <Fill> placeholder, matching src/pages/CaseStudyLMMS.tsx. They mark a real gap
 * (a screenshot, a metric, a date) rather than papering over it with a guess.
 */

const SITE = 'Laila Mohamed Fikry';
const EMAIL = 'laila.mohamed.fikry@gmail.com';

/* ─── Inline placeholder ───────────────────────────────────────────────────
   Deliberately loud. If one of these reaches production it should look like a
   bug, not like copy. */
const Fill = ({ children }: { children: ReactNode }) => (
  <span className="inline whitespace-normal rounded-md border border-dashed border-amber-500/50 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[0.85em] font-medium text-amber-700 dark:text-amber-300">
    [{children}]
  </span>
);

/** Turns `[[gap markers]]` inside a section body into <Fill> spans. */
const renderBody = (text: string): ReactNode[] =>
  text
    .split(/\[\[([^\]]+)\]\]/g)
    .map((part, i) => (i % 2 === 1 ? <Fill key={i}>{part}</Fill> : part));

/* The page reads like a magazine article: one big opening picture, a row of
   facts, then the story in a single column with pictures between sections. */
const COLUMN = 'mx-auto w-full max-w-[700px]';
const H2 = 'font-poppins text-2xl font-bold leading-tight tracking-tight text-heading sm:text-[32px]';
const focusRing =
  'outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background';

const Picture = ({ shot, className, eager = false, decorative = false }: { shot: Shot; className: string; eager?: boolean; decorative?: boolean }) => {
  const size = sizeOf(shot.src);
  return (
    <img
      src={shot.src}
      alt={decorative ? '' : shot.alt}
      width={size?.w}
      height={size?.h}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy={isRemote(shot.src) ? 'no-referrer' : undefined}
      className={className}
    />
  );
};

const DemoVideo = ({ id, title, eager = false }: { id: string; title: string; eager?: boolean }) => (
  <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-lg">
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
      title={`${title} demo video`}
      loading={eager ? 'eager' : 'lazy'}
      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
      className="h-full w-full"
    />
  </div>
);

const outlineButton = 'h-12 rounded-xl border-subtle bg-surface px-6 font-bold text-heading hover:bg-surface-overlay';

/** A full-width way into the next project, so the page never ends in a dead stop. */
const NextProject = ({ project }: { project: Project }) => {
  const [name, subtitle] = splitTitle(project.title);
  // A logo says little at this size; use the first real picture when there is one.
  const shot: Shot =
    isLogo(project.image) && project.gallery && project.gallery.length > 1
      ? project.gallery[Math.min(4, project.gallery.length - 1)]
      : { src: project.image, alt: '' };
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group grid bg-[#3c1a8a] text-[#e8e1fb] outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white sm:grid-cols-2 sm:items-center"
    >
      <span className="order-2 px-6 py-10 font-inter sm:order-1 sm:px-[6vw]">
        Next project
        <span className="mt-2 block text-balance font-poppins text-2xl font-bold leading-tight text-white underline-offset-4 group-hover:underline lg:text-[40px]">{name}</span>
        {subtitle && <span className="mt-2 block">{subtitle}</span>}
      </span>
      <Picture
        shot={shot}
        decorative
        className={`order-1 h-[220px] w-full sm:order-2 sm:h-[340px] ${isLogo(shot.src) ? 'object-contain p-16' : 'object-cover object-[50%_20%]'}`}
      />
    </Link>
  );
};

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { projects, ready } = useProjects();
  const project = projects.find((p) => p.slug === slug);
  const [viewing, setViewing] = useState<number | null>(null);
  // The viewer has no Radix trigger, so keyboard focus is returned by hand.
  const opener = useRef<HTMLButtonElement | null>(null);

  // Only a new address goes to the top. `project` is a fresh object on every render,
  // so tying this to it would jump the page each time a picture opens or closes.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const pageTitle = project ? `${project.title} | ${SITE}` : `Project not found | ${SITE}`;
  const pageDescription = project ? project.tagline ?? project.description : null;

  useEffect(() => {
    const previousTitle = document.title;
    const meta = document.querySelector('meta[name=description]');
    const previousDescription = meta?.getAttribute('content') ?? null;

    document.title = pageTitle;
    if (pageDescription) meta?.setAttribute('content', pageDescription);

    return () => {
      document.title = previousTitle;
      if (meta && previousDescription !== null) {
        meta.setAttribute('content', previousDescription);
      }
    };
  }, [pageTitle, pageDescription]);

  // A project that exists only in the admin store is not known until it loads.
  if (!project && !ready) return <PageLoader />;

  const hasPublicRepo = Boolean(project?.github && project.github !== '#');
  const isPrivateSource = project?.sourceStatus === 'private' || project?.github === '#';
  const gallery = project?.gallery ?? [];
  const hero = project ? pickHero(project) : null;
  const pictures = project ? placePictures(project, hero) : [];
  const shownInStory = new Set(pictures.flat(2).map(shot => shot.src));
  const [name, subtitle] = splitTitle(project?.title ?? '');
  const position = projects.findIndex(p => p.slug === slug);
  const next = project && projects.length > 1 ? projects[(position + 1) % projects.length] : null;

  const facts = (
    [
      ['Result', /place/i.test(project?.status ?? '') ? project?.status : undefined],
      ['Status', /place/i.test(project?.status ?? '') ? undefined : project?.status],
      ['My role', project?.role],
      ['Built with', project?.tech.join(', ')],
      ['Languages', project?.languages?.some(l => !project.tech.includes(l)) ? project.languages.join(', ') : undefined],
      ['Source', hasPublicRepo ? 'Public on GitHub' : isPrivateSource ? 'Private' : undefined],
    ] as [string, string | undefined][]
  ).filter((fact): fact is [string, string] => Boolean(fact[1]));

  const openPicture = (shot: Shot, target: HTMLButtonElement) => {
    opener.current = target;
    setViewing(Math.max(0, gallery.findIndex(g => g.src === shot.src)));
  };

  return (
    <div className="relative min-h-screen bg-surface transition-colors duration-500">
      {/* Top bar */}
      <div className="sticky top-0 z-40 border-b border-subtle bg-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded-lg text-sm font-bold text-body transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <ArrowLeft size={16} />
            Back to projects
          </Link>
        </div>
      </div>

      {!project ? (
        /* ─── Not found: no redirect, just an honest dead end with a way out ─── */
        <main className="relative z-10 mx-auto max-w-3xl px-4 pb-24 pt-16 sm:px-6">
          <div className="rounded-3xl border border-dashed border-subtle bg-surface-elevated p-8 text-center sm:p-12">
            <FileQuestion size={30} className="mx-auto mb-4 text-primary/60" />
            <h1 className="mb-3 font-poppins text-2xl font-black tracking-tight text-heading sm:text-3xl">
              Project not found
            </h1>
            <p className="mx-auto mb-8 max-w-md font-inter text-[15px] leading-relaxed text-body">
              There is no project at{' '}
              <code className="break-all rounded-md border border-subtle bg-surface-overlay px-1.5 py-0.5 font-mono text-[0.9em] text-heading">
                /projects/{slug}
              </code>
              . It may have been renamed, or the link may be mistyped.
            </p>
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/10 px-4 py-2.5 font-inter text-sm font-bold text-primary transition-colors hover:bg-primary/20"
            >
              <ArrowLeft size={15} />
              Back to all projects
            </Link>
          </div>
        </main>
      ) : (
        <article>
          <motion.header
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mx-auto max-w-6xl px-4 pb-10 pt-12 text-center sm:px-6 sm:pt-16"
          >
            <h1 className="text-balance font-poppins font-extrabold leading-[1.06] tracking-tight text-heading">
              <span className={`block ${name.length > 16 ? 'text-4xl sm:text-5xl lg:text-6xl' : 'text-[42px] sm:text-6xl lg:text-[84px]'}`}>{name}</span>
              {subtitle && <span className="mt-3 block text-lg font-semibold leading-snug sm:text-2xl lg:text-[28px]">{subtitle}</span>}
            </h1>
            {project.tagline && (
              <p className="mx-auto mt-5 max-w-[46ch] text-pretty font-inter text-lg leading-relaxed text-body sm:text-xl">{project.tagline}</p>
            )}
          </motion.header>

          {/* ─── Opening picture ─── */}
          {hero?.kind === 'lineup' && (
            <div aria-hidden="true" className="flex h-[350px] justify-start gap-3 overflow-hidden bg-[#3c1a8a] px-4 sm:h-[clamp(350px,44vw,600px)] sm:justify-center sm:gap-[2vw]">
              {hero.shots.map((shot, i) => (
                <Picture
                  key={shot.src}
                  shot={shot}
                  eager
                  decorative
                  className={`h-auto w-[145px] flex-none self-start rounded-[18px] sm:w-[clamp(130px,18vw,250px)] sm:rounded-[28px] ${i % 2 ? 'mt-6 sm:mt-10' : 'mt-14 sm:mt-28'}`}
                />
              ))}
            </div>
          )}
          {hero?.kind === 'wide' && <Picture shot={hero.shot} eager className="h-[clamp(230px,48vw,680px)] w-full object-cover" />}
          {hero?.kind === 'framed' && (
            <div className="flex justify-center bg-[#3c1a8a] px-4 py-8 sm:px-6 sm:py-14">
              <Picture
                shot={hero.shot}
                eager
                className={
                  isLogo(hero.shot.src)
                    ? 'h-32 w-auto min-w-32 max-w-full rounded-3xl bg-white object-contain p-6 sm:h-44 sm:min-w-44'
                    : 'h-auto max-h-[640px] w-auto max-w-full rounded-xl shadow-2xl sm:rounded-2xl'
                }
              />
            </div>
          )}
          {hero?.kind === 'video' && project.video && (
            <div className="bg-[#3c1a8a] px-4 py-8 sm:px-6 sm:py-14">
              <div className="mx-auto max-w-5xl">
                <DemoVideo id={project.video} title={project.title} eager />
              </div>
            </div>
          )}

          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            {/* ─── Facts ─── */}
            <dl className="grid gap-x-10 gap-y-5 border-b border-subtle py-7 font-inter text-[15px] leading-normal sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none">
              {facts.map(([term, value]) => (
                <div key={term}>
                  <dt className="font-semibold text-heading">{term}</dt>
                  <dd className="text-body">{value}</dd>
                </div>
              ))}
            </dl>

            {/* ─── Summary and links ─── */}
            <div className={`${COLUMN} pt-12 sm:pt-16`}>
              <p className="text-pretty font-inter text-xl font-medium leading-normal text-heading sm:text-2xl sm:leading-normal">{project.description}</p>
              <section aria-label="Project links" className="mt-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  {project.trailer && (
                    <Button asChild className="h-12 rounded-xl px-6 font-bold">
                      <a href="#trailer">
                        <Play size={16} className="mr-2" />
                        Watch the trailer
                      </a>
                    </Button>
                  )}
                  {/* asChild throughout: an <a> wrapping a <Button> renders a link
                      containing a button, two tab stops where the inner one does nothing. */}
                  {project.live && project.live !== '#' && (
                    <Button asChild className="h-12 rounded-xl px-6 font-bold">
                      <a href={project.live} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('project_live_click', { project: project.slug })}>
                        {project.liveLabel ?? 'Live Demo'}
                        <ExternalLink size={16} className="ml-2" />
                      </a>
                    </Button>
                  )}
                  {project.apk && (
                    <Button asChild variant="outline" className={outlineButton}>
                      <a href={project.apk} download>
                        <Download size={16} className="mr-2" />
                        Download App
                      </a>
                    </Button>
                  )}
                  {project.links?.map(link => (
                    <Button key={link.url} asChild variant="outline" className={outlineButton}>
                      <a href={link.url} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('project_link_click', { project: project.slug, label: link.label })}>
                        {link.label}
                        <ExternalLink size={16} className="ml-2" />
                      </a>
                    </Button>
                  ))}
                  {hasPublicRepo && (
                    <Button asChild variant="outline" className={outlineButton}>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github size={16} className="mr-2" />
                        Source
                      </a>
                    </Button>
                  )}
                </div>
                {/* Sets expectations before the click rather than after it. */}
                {project.liveNote && <p className="mt-5 font-inter text-[15px] leading-relaxed text-body">{project.liveNote}</p>}
                {isPrivateSource && (
                  <p className="mt-5 font-inter text-[15px] leading-relaxed text-body">
                    <Lock size={14} aria-hidden="true" className="mr-1.5 inline-block align-[-1px] text-subtle" />
                    {project.privateNote ?? project.note ?? 'The source is private. Details available on request.'}{' '}
                    <a
                      href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Walkthrough — ${project.title}`)}`}
                      className={`rounded font-semibold text-primary underline underline-offset-4 ${focusRing}`}
                    >
                      Request a walkthrough
                    </a>
                  </p>
                )}
              </section>
            </div>

            {/* Trailer hosted on this site. Nothing but the poster loads until play. */}
            {project.trailer && (
              <section id="trailer" className="mx-auto max-w-5xl scroll-mt-12 pt-14" aria-label="Trailer">
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={project.trailer.poster}
                  aria-label={`${project.title} trailer`}
                  onPlay={() => trackEvent('project_trailer_play', { project: project.slug })}
                  className="aspect-video w-full rounded-2xl bg-black shadow-lg"
                >
                  <source src={project.trailer.src} type="video/mp4" />
                  {project.trailer.captions && (
                    <track kind="captions" src={project.trailer.captions} srcLang="en" label="English" default />
                  )}
                </video>
                {project.trailer.note && <p className="mt-3 font-inter text-sm text-body">{project.trailer.note}</p>}
              </section>
            )}
            {project.video && hero?.kind !== 'video' && (
              <section className="mx-auto max-w-5xl pt-14" aria-label="Demo video">
                <DemoVideo id={project.video} title={project.title} />
              </section>
            )}

            {/* ─── The story ─── */}
            <div className="pt-6">
              {project.sections?.map((section, i) => (
                <div key={section.heading}>
                  <section className={`${COLUMN} py-6 sm:py-8`}>
                    <h2 className={`mb-3.5 text-balance ${H2}`}>{section.heading}</h2>
                    <p className="text-pretty font-inter text-[17px] leading-[1.75] text-body">{renderBody(section.body)}</p>
                  </section>
                  {pictures[i]?.map(row => {
                    const phones = isPortrait(row[0].src);
                    const matted = !phones && screenshotProjects.has(project.slug);
                    return (
                      <div
                        key={row[0].src}
                        className={
                          phones
                            ? 'mx-auto flex max-w-[860px] gap-4 overflow-x-auto py-6 sm:justify-center sm:gap-8 sm:overflow-visible sm:py-8'
                            : `mx-auto grid gap-6 py-5 sm:py-6 ${row.length > 1 ? 'sm:grid-cols-2' : 'max-w-4xl'}`
                        }
                      >
                        {row.map(shot => (
                          <figure key={shot.src} className={phones ? 'w-[200px] flex-none sm:w-auto sm:max-w-[265px] sm:flex-1' : ''}>
                            <button
                              type="button"
                              onClick={e => openPicture(shot, e.currentTarget)}
                              aria-label={`Enlarge picture: ${shot.caption ?? shot.alt}`}
                              className={`block w-full overflow-hidden ${
                                matted
                                  ? `rounded-2xl bg-[#d9ccf8] p-3 dark:bg-[#33265f] sm:rounded-3xl ${row.length > 1 ? 'sm:p-6' : 'sm:p-10'}`
                                  : `bg-surface-overlay ${phones ? 'rounded-3xl border border-subtle' : 'rounded-2xl'}`
                              } ${focusRing}`}
                            >
                              <Picture shot={shot} className={`mx-auto h-auto w-full ${matted ? 'rounded-md shadow-[0_10px_30px_-8px_rgba(45,20,105,0.45)] ring-1 ring-[#3c1a8a]/15 sm:rounded-lg' : 'max-h-[720px] object-contain'}`} />
                            </button>
                            {shot.caption && <figcaption className="mt-3 font-inter text-[14.5px] leading-normal text-body">{shot.caption}</figcaption>}
                          </figure>
                        ))}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* The story shows a selection; the rest stay one click away. */}
            {gallery.length > 1 && gallery.some(shot => !shownInStory.has(shot.src) && !(hero && 'shot' in hero && hero.shot.src === shot.src)) && (
              <div className={`${COLUMN} pt-2`}>
                <Button asChild variant="outline" className={outlineButton}>
                  <button type="button" onClick={e => openPicture(gallery[0], e.currentTarget)}>
                    See all {gallery.length} pictures
                  </button>
                </Button>
              </div>
            )}

            {project.highlights && project.highlights.length > 0 && (
              <section className={`${COLUMN} pt-14`}>
                <h2 className={`mb-5 ${H2}`}>Highlights</h2>
                <ul className="border-t border-subtle">
                  {project.highlights.map(highlight => (
                    <li key={highlight} className="border-b border-subtle py-4 font-inter text-[17px] leading-normal text-heading">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.caseStudy && (
              <Link to={project.caseStudy} className={`group ${COLUMN} mt-14 flex items-center justify-between gap-6 rounded ${focusRing}`}>
                <span>
                  <span className="block font-poppins text-xl font-bold leading-snug text-primary underline-offset-4 group-hover:underline sm:text-2xl">
                    Read the architecture write-up
                  </span>
                  <span className="mt-1.5 block font-inter leading-relaxed text-body">
                    The decisions behind {name}, with the trade-offs each one carries.
                  </span>
                </span>
                <ArrowRight size={22} aria-hidden="true" className="flex-none text-primary transition-transform group-hover:translate-x-1" />
              </Link>
            )}

            <section className={`${COLUMN} pb-16 pt-16 sm:pb-20`}>
              <h2 className={`mb-3 ${H2}`}>Want to go deeper on this one?</h2>
              <p className="mb-6 font-inter text-[17px] leading-relaxed text-body">
                Happy to walk through the code, the schema, or the parts that did not work.
              </p>
              <Button asChild className="mb-6 h-12 w-full rounded-xl px-6 font-bold sm:w-auto">
                <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(project.title)}`}>
                  <Mail size={16} className="mr-2" />
                  Discuss this project
                </a>
              </Button>
              {/* Share comes last: by this point a reader knows whether it is worth passing on. */}
              <ShareLinks title={project.title} label="Share this project" />
            </section>
          </div>

          {next && <NextProject project={next} />}

          {viewing !== null && gallery[viewing] && (
            <PhotoViewer
              title={name}
              photos={gallery}
              index={viewing}
              onIndex={setViewing}
              onClose={() => {
                setViewing(null);
                setTimeout(() => opener.current?.focus({ preventScroll: true }));
              }}
            />
          )}
        </article>
      )}
    </div>
  );
};

export default ProjectDetail;

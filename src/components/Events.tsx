import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { m as motion } from 'framer-motion';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowUpRight, Award, Calendar, ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import { events, type EventEntry } from '@/data/events';
import dims from '@/data/image-dimensions.json';
import InkUnderline from './InkUnderline';

const imageDimensions = dims as Record<string, { w: number; h: number } | undefined>;

const linkClass =
  'inline-flex items-center gap-1.5 rounded-xl border border-primary/20 bg-primary/10 px-4 py-2.5 text-sm font-bold text-primary outline-none transition-colors hover:bg-primary/20 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2';

const controlClass =
  'flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white outline-none backdrop-blur transition-colors hover:bg-white/30 focus-visible:ring-2 focus-visible:ring-white';

/** Full-screen viewer for one event's photos. Arrow keys, buttons and swipes move between them. */
const PhotoViewer = ({
  event,
  index,
  onIndex,
  onClose,
}: {
  event: EventEntry;
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
}) => {
  const count = event.photos.length;
  const photo = event.photos[index];
  const size = imageDimensions[photo.src];
  const touchStart = useRef<number | null>(null);

  const step = useCallback((by: number) => onIndex((index + by + count) % count), [count, index, onIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  return (
    <Dialog.Root open onOpenChange={open => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-black/90" />
        <Dialog.Content
          data-lenis-prevent
          aria-describedby={undefined}
          className="fixed inset-0 z-[91] flex flex-col outline-none"
          onTouchStart={e => {
            touchStart.current = e.touches.length === 1 ? e.touches[0].clientX : null;
          }}
          onTouchEnd={e => {
            if (touchStart.current === null) return;
            const moved = e.changedTouches[0].clientX - touchStart.current;
            touchStart.current = null;
            if (Math.abs(moved) > 50) step(moved > 0 ? -1 : 1);
          }}
        >
          <div className="flex items-center justify-between gap-4 p-4">
            <Dialog.Title className="font-poppins text-sm font-bold text-white sm:text-base">{event.name}</Dialog.Title>
            <Dialog.Close aria-label="Close photos" className={controlClass}>
              <X size={20} />
            </Dialog.Close>
          </div>

          {/* Clicking the empty space around the photo closes the viewer. */}
          <div
            className="flex min-h-0 flex-1 items-center justify-center px-4"
            onClick={e => e.target === e.currentTarget && onClose()}
          >
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              width={size?.w}
              height={size?.h}
              className="h-auto max-h-full w-auto max-w-full rounded-xl object-contain"
            />
          </div>

          <div className="flex items-center justify-center gap-4 p-4 sm:gap-6">
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={`${controlClass} shrink-0`}>
              <ChevronLeft size={22} />
            </button>
            <p aria-live="polite" className="flex min-h-[3.5rem] w-full max-w-xl flex-col justify-center text-center font-inter text-sm text-white/90">
              {photo.caption}
              <span className="font-mono text-xs text-white/60">
                {index + 1} / {count}
              </span>
            </p>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className={`${controlClass} shrink-0`}>
              <ChevronRight size={22} />
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

const Events = () => {
  const [open, setOpen] = useState<{ event: EventEntry; index: number } | null>(null);
  // The viewer has no Radix trigger, so remember which photo opened it and
  // return keyboard focus there when it closes.
  const opener = useRef<HTMLButtonElement | null>(null);

  return (
    <section id="events" className="relative overflow-hidden bg-surface py-24 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6 font-poppins text-4xl font-black tracking-tight text-heading sm:text-5xl lg:text-6xl"
          >
            Events &amp;{' '}
            <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">Moments</span>
          </motion.h2>
          <InkUnderline />
          <p className="mx-auto max-w-2xl font-inter text-lg text-body">
            Hackathons I took part in, and the people I built with.
          </p>
        </div>

        <div className="space-y-12">
          {events.map(event => (
            <motion.article
              key={event.id}
              aria-labelledby={`event-${event.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border border-subtle bg-surface-elevated p-5 shadow-sm sm:p-8"
            >
              <div className="mb-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-10">
                <div>
                  <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-white">
                    <Award size={14} aria-hidden="true" />
                    {event.result}
                  </span>
                  <h3 id={`event-${event.id}`} className="mb-3 font-poppins text-2xl font-black text-heading">
                    {event.name}
                  </h3>
                  <p className="flex flex-wrap gap-x-5 gap-y-1.5 font-inter text-sm text-subtle">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={14} aria-hidden="true" />
                      {event.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={14} aria-hidden="true" />
                      {event.place}
                    </span>
                  </p>
                </div>
                <div>
                  <p className="mb-4 font-inter leading-relaxed text-body">{event.summary}</p>
                  <div className="flex flex-wrap gap-3">
                    {event.links.map(link =>
                      link.url.startsWith('/') ? (
                        <Link key={link.url} to={link.url} className={linkClass}>
                          {link.label}
                        </Link>
                      ) : (
                        <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                          {link.label}
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* One large photo plus squares. 5 or 9 photos fill the desktop grid exactly. */}
              <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
                {event.photos.map((photo, index) => {
                  const size = imageDimensions[photo.src];
                  return (
                    <li
                      key={photo.src}
                      className={index === 0 ? 'col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto' : 'aspect-square'}
                    >
                      <button
                        type="button"
                        onClick={e => {
                          opener.current = e.currentTarget;
                          setOpen({ event, index });
                        }}
                        aria-label={`Open photo: ${photo.caption}`}
                        className="group relative block h-full w-full overflow-hidden rounded-2xl bg-surface-overlay outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          width={size?.w}
                          height={size?.h}
                          loading="lazy"
                          decoding="async"
                          style={{ objectPosition: photo.focus }}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>

      {open && (
        <PhotoViewer
          event={open.event}
          index={open.index}
          onIndex={index => setOpen({ event: open.event, index })}
          onClose={() => {
            setOpen(null);
            requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
          }}
        />
      )}
    </section>
  );
};

export default Events;

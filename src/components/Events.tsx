import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { m as motion } from 'framer-motion';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowUpRight, Calendar, ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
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

/** Photos shown before "Show all" is pressed. */
const FIRST_PHOTOS = 9;

/** One event as a badge on a lanyard. Its cover is the event's first photo. */
const EventPass = ({ event, selected, onSelect }: { event: EventEntry; selected: boolean; onSelect: () => void }) => {
  const cover = event.photos[0];
  const size = imageDimensions[cover.src];

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-controls="event-story"
      className="group relative w-[48%] max-w-[340px] origin-top pt-16 text-left outline-none transition-transform duration-500 motion-safe:hover:rotate-[1.5deg] sm:pt-24"
    >
      <span aria-hidden="true" className="absolute left-1/2 top-0 h-[4.5rem] w-4 -translate-x-1/2 bg-purple-700 sm:h-[6.5rem] sm:w-[22px]" />
      <span
        className={`relative block overflow-hidden rounded-2xl border bg-surface-elevated shadow-lg transition-shadow group-focus-visible:ring-2 group-focus-visible:ring-primary group-focus-visible:ring-offset-4 ${
          selected ? 'border-primary ring-2 ring-primary' : 'border-subtle'
        }`}
      >
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-2.5 z-10 h-2 w-9 -translate-x-1/2 rounded-full bg-surface sm:top-3 sm:h-[11px] sm:w-[54px]"
        />
        <img
          src={cover.src}
          alt=""
          width={size?.w}
          height={size?.h}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: cover.focus }}
          className={`aspect-[5/4] w-full object-cover transition-[filter] duration-500 ${
            selected ? '' : 'saturate-50 group-hover:saturate-100'
          }`}
        />
        <span className="block bg-purple-700 px-3 py-2 text-xs font-bold text-white sm:px-5 sm:py-2.5 sm:text-sm">{event.result}</span>
        <span className="block p-3 sm:p-5">
          <span className="block font-poppins text-sm font-extrabold leading-tight text-heading sm:text-lg">{event.name}</span>
          <span className="mt-1.5 block font-inter text-xs leading-relaxed text-body sm:text-sm">
            {event.team}
            <br />
            {event.date}
          </span>
        </span>
      </span>
    </button>
  );
};

const Events = () => {
  const [selectedId, setSelectedId] = useState(events[0].id);
  const [showAll, setShowAll] = useState(false);
  const event = events.find(e => e.id === selectedId) ?? events[0];
  const [open, setOpen] = useState<{ event: EventEntry; index: number } | null>(null);
  // The viewer has no Radix trigger, so remember which photo opened it and
  // return keyboard focus there when it closes.
  const opener = useRef<HTMLButtonElement | null>(null);

  return (
    <section id="events" className="relative overflow-hidden bg-surface py-24 transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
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
            Hackathons I took part in, and the people I built with. Pick a pass to see its photos.
          </p>
        </div>

        <div role="group" aria-label="Choose an event" className="flex items-start justify-center gap-3 sm:gap-12 lg:gap-20">
          {events.map(e => (
            <EventPass
              key={e.id}
              event={e}
              selected={e.id === event.id}
              onSelect={() => {
                if (e.id !== event.id) setShowAll(false);
                setSelectedId(e.id);
              }}
            />
          ))}
        </div>

        <motion.article
          key={event.id}
          id="event-story"
          aria-labelledby={`event-${event.id}`}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12"
        >
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h3 id={`event-${event.id}`} className="mb-3 font-poppins text-2xl font-black text-heading">
              {event.name}
            </h3>
            <p className="mb-4 flex flex-wrap gap-x-5 gap-y-1.5 font-inter text-sm text-subtle">
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={14} aria-hidden="true" />
                {event.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} aria-hidden="true" />
                {event.place}
              </span>
            </p>
            <p className="mb-5 font-inter leading-relaxed text-body">{event.summary}</p>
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

          {/* Photos keep their own shape, so any number of them fits. */}
          <div>
            <ul className="columns-2 gap-3 md:columns-3">
              {(showAll ? event.photos : event.photos.slice(0, FIRST_PHOTOS)).map((photo, index) => {
                const size = imageDimensions[photo.src];
                return (
                  <li key={photo.src} className="mb-3 break-inside-avoid">
                    <button
                      type="button"
                      onClick={e => {
                        opener.current = e.currentTarget;
                        setOpen({ event, index });
                      }}
                      aria-label={`Open photo: ${photo.caption}`}
                      className="group block w-full overflow-hidden rounded-xl bg-surface-overlay outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={size?.w}
                        height={size?.h}
                        loading="lazy"
                        decoding="async"
                        className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
            {event.photos.length > FIRST_PHOTOS && (
              <div className="mt-4 text-center">
                <button type="button" onClick={() => setShowAll(v => !v)} aria-expanded={showAll} className={linkClass}>
                  {showAll ? 'Show fewer photos' : `Show all ${event.photos.length} photos`}
                </button>
              </div>
            )}
          </div>
        </motion.article>
      </div>

      {open && (
        <PhotoViewer
          event={open.event}
          index={open.index}
          onIndex={index => setOpen({ event: open.event, index })}
          onClose={() => {
            setOpen(null);
            setTimeout(() => opener.current?.focus({ preventScroll: true }));
          }}
        />
      )}
    </section>
  );
};

export default Events;

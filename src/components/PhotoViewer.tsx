import { useCallback, useEffect, useRef } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import dims from '@/data/image-dimensions.json';

const imageDimensions = dims as Record<string, { w: number; h: number } | undefined>;

export type ViewerPhoto = { src: string; alt: string; caption?: string };

const controlClass =
  'flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white outline-none backdrop-blur transition-colors hover:bg-white/30 focus-visible:ring-2 focus-visible:ring-white';

/** Full-screen viewer for a set of photos. Arrow keys, buttons and swipes move between them. */
const PhotoViewer = ({
  title,
  photos,
  index,
  onIndex,
  onClose,
}: {
  title: string;
  photos: ViewerPhoto[];
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
}) => {
  const count = photos.length;
  const photo = photos[index];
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
            <Dialog.Title className="font-poppins text-sm font-bold text-white sm:text-base">{title}</Dialog.Title>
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
              {photo.caption ?? photo.alt}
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

export default PhotoViewer;

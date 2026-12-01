import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { ArtworkView } from '../lib/artworkImages';
import { ArtImage } from './ArtImage';

interface Props {
  title: string;
  images: ArtworkView[];
  index: number;
  onSelect: (index: number) => void;
  onClose: () => void;
}

export function ArtworkViewer({ title, images, index, onSelect, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const [zoomed, setZoomed] = useState(false);
  const image = images[index];
  const canBrowse = images.length > 1;

  useEffect(() => {
    const panel = dialog.current!;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    panel.showModal();
    document.body.style.overflow = 'hidden';

    return () => {
      panel.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, []);

  useLayoutEffect(() => {
    const area = viewport.current;
    if (!area || !zoomed) return;
    area.scrollTo((area.scrollWidth - area.clientWidth) / 2, (area.scrollHeight - area.clientHeight) / 2);
  }, [zoomed]);

  function browse(offset: number) {
    setZoomed(false);
    onSelect((index + offset + images.length) % images.length);
  }

  const ZoomIcon = zoomed ? ZoomOut : ZoomIn;

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      className="artwork-viewer on-dark text-[#F7F5F2]"
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={event => {
        if (!canBrowse || zoomed || event.altKey || event.metaKey || event.ctrlKey) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          browse(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id={titleId} className="font-serif text-lg italic sm:text-2xl">{title}</h2>
        <button autoFocus type="button" className="artwork-viewer-button" aria-label="Close image viewer" onClick={onClose}>
          <X size={22} aria-hidden="true" />
        </button>
      </div>

      <div
        ref={viewport}
        className="artwork-viewer-viewport"
        data-zoomed={zoomed}
        tabIndex={zoomed ? 0 : undefined}
        role={zoomed ? 'region' : undefined}
        aria-label={zoomed ? 'Zoomed image. Scroll to explore.' : undefined}
      >
        <div className="artwork-viewer-image">
          <ArtImage
            src={image.imageUrl}
            alt={image.alt}
            fit="contain"
            priority
            sizes={zoomed ? '200vw' : '100vw'}
            className="block object-contain"
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <p className="text-xs leading-snug text-[#E5E1DA]" aria-live="polite">
          {image.label}{canBrowse && <span className="ml-2 text-[#BCB4A8]">{index + 1} / {images.length}</span>}
        </p>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            className="artwork-viewer-button"
            aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
            onClick={() => setZoomed(current => !current)}
          >
            <ZoomIcon size={19} aria-hidden="true" />
          </button>
          {canBrowse && (
            <>
              <button type="button" className="artwork-viewer-button" aria-label="Previous image" onClick={() => browse(-1)}>
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <button type="button" className="artwork-viewer-button" aria-label="Next image" onClick={() => browse(1)}>
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}

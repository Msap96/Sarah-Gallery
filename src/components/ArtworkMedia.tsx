import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import type { Artwork } from '../types';
import { getArtworkImages } from '../lib/artworkImages';
import { hasVerifiedScale } from '../lib/dimensions';
import { ArtImage } from './ArtImage';
import { ArtworkViewer } from './ArtworkViewer';
import { RoomView } from './RoomView';

export function ArtworkMedia({ work }: { work: Artwork }) {
  const images = getArtworkImages(work);
  const [imageIndex, setImageIndex] = useState(0);
  const [showScale, setShowScale] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);
  const activeImage = images[imageIndex];
  const verifiedScale = hasVerifiedScale(work);

  return (
    <>
      {showScale && verifiedScale ? (
        <div className="flex min-h-0 w-full flex-1 items-center justify-center">
          <RoomView work={work} />
        </div>
      ) : (
        <button
          type="button"
          aria-label={`Enlarge image: ${activeImage.alt}`}
          aria-haspopup="dialog"
          onClick={event => {
            event.currentTarget.focus({ preventScroll: true });
            setViewerOpen(true);
          }}
          className="group flex w-full cursor-zoom-in flex-col items-center gap-2"
        >
          <span className="artwork-media-image">
            <ArtImage
              src={activeImage.imageUrl}
              alt={activeImage.alt}
              priority
              fit="contain"
              sizes="(min-width: 768px) 60vw, calc(100vw - 2.5rem)"
              className="block h-auto max-h-full w-auto max-w-full object-contain shadow-sm"
            />
          </span>
          <span className="flex min-h-11 items-center gap-2 self-end px-2 text-[10px] font-semibold uppercase tracking-widest text-[#5E503F] group-hover:text-[#2D2926]">
            <Maximize2 size={14} aria-hidden="true" /> Enlarge
          </span>
        </button>
      )}

      {(images.length > 1 || verifiedScale) && (
        <div
          role="group"
          aria-label="Artwork views"
          className="flex w-full flex-wrap gap-2 border-t border-[#D8D2C8] pt-4"
        >
          {images.map((image, index) => {
            const selected = !showScale && index === imageIndex;
            return (
              <button
                key={image.imageUrl}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setShowScale(false);
                  setImageIndex(index);
                }}
                className={`flex min-h-12 items-center gap-2 border p-1.5 pr-3 text-xs text-[#2D2926] transition-colors ${
                  selected ? 'border-[#756654] bg-[#F7F5F2]' : 'border-transparent hover:bg-[#F7F5F2]'
                }`}
              >
                <ArtImage
                  src={image.imageUrl}
                  alt=""
                  sizes="36px"
                  fit={image.kind === 'detail' ? 'cover' : 'contain'}
                  className={`h-9 w-9 bg-[#DED9CF] ${image.kind === 'detail' ? 'object-cover' : 'object-contain'}`}
                />
                {image.label}
              </button>
            );
          })}
          {verifiedScale && (
            <button
              type="button"
              aria-pressed={showScale}
              className={`min-h-12 border px-3 text-xs text-[#2D2926] transition-colors ${
                showScale ? 'border-[#756654] bg-[#F7F5F2]' : 'border-transparent hover:bg-[#F7F5F2]'
              }`}
              onClick={() => setShowScale(true)}
            >
              View to scale
            </button>
          )}
        </div>
      )}

      {viewerOpen && (
        <ArtworkViewer
          title={work.title}
          images={images}
          index={imageIndex}
          onSelect={setImageIndex}
          onClose={() => setViewerOpen(false)}
        />
      )}
    </>
  );
}

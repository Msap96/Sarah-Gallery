import type { Artwork, ArtworkPhoto } from '../types';

export type ArtworkView = Omit<ArtworkPhoto, 'kind'> & { kind: 'artwork' | ArtworkPhoto['kind'] };

export function getArtworkImages(work: Artwork): ArtworkView[] {
  return [
    { imageUrl: work.imageUrl, alt: work.title, label: 'Artwork', kind: 'artwork' },
    ...(work.photos ?? []),
  ];
}

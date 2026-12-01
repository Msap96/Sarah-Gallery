import React from 'react';
import { useGallery } from '../contexts/GalleryContext';
import { ArtImage } from '../components/ArtImage';
import { Reveal } from '../components/Reveal';

export const About: React.FC = () => {
  const { artistInfo } = useGallery();
  return (
    <div className="flex-grow max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
      <div className="grid lg:grid-cols-2 items-center gap-12 lg:gap-16">
        <Reveal
          className="w-full max-w-md mx-auto border border-[#E5E1DA] p-2 bg-white"
        >
          <ArtImage
            src={artistInfo.portraitUrl}
            alt={artistInfo.portraitAlt ?? artistInfo.name}
            priority
            sizes="(min-width: 1024px) 432px, (min-width: 496px) 430px, calc(100vw - 50px)"
            className="w-full h-auto"
          />
        </Reveal>
        <Reveal
          delay={0.15}
          className="w-full flex flex-col justify-center"
        >
          <h1 className="text-[10px] uppercase tracking-widest font-bold mb-4 text-[#756654]">Artist Bio</h1>
          <div className="font-serif text-2xl leading-relaxed italic text-[#5E503F] mb-8">
            <p>{artistInfo.bio}</p>
          </div>

          <div className="space-y-6 mt-8 pt-8 border-t border-[#E5E1DA]">
            <h2 className="text-[10px] uppercase tracking-widest font-bold text-[#756654]">Connect & Inquiries</h2>
            <div className="flex flex-col space-y-4 text-xs tracking-widest uppercase opacity-70">
              <a href={`mailto:${artistInfo.email}`} className="flex items-center hover:opacity-100 transition-colors w-max">
                <span>{artistInfo.email}</span>
              </a>
              {artistInfo.socials.instagram && (
                <a href={artistInfo.socials.instagram} target="_blank" rel="noreferrer" className="flex items-center hover:opacity-100 transition-colors w-max">
                  <span>Instagram</span>
                </a>
              )}
              {artistInfo.socials.twitter && (
                <a href={artistInfo.socials.twitter} target="_blank" rel="noreferrer" className="flex items-center hover:opacity-100 transition-colors w-max">
                  <span>Twitter</span>
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
      {artistInfo.bioPhotos && artistInfo.bioPhotos.length > 0 && (
        <div className="grid sm:grid-cols-2 items-start gap-6 mt-12 lg:mt-16 pt-12 border-t border-[#E5E1DA]">
          {artistInfo.bioPhotos.map(photo => (
            <Reveal key={photo.imageUrl} className="border border-[#E5E1DA] p-2 bg-white">
              <ArtImage
                src={photo.imageUrl}
                alt={photo.alt}
                sizes="(min-width: 1024px) 450px, (min-width: 640px) calc((100vw - 90px) / 2), calc(100vw - 50px)"
                className="w-full h-auto"
              />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
};

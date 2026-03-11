'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

type GalleryImage = {
  src: string;
  alt: string;
  label: string;
};

const galleryImages: GalleryImage[] = [
  {
    src: '/developments/city-mall-enugu-exterior.png',
    alt: 'City Mall Enugu exterior view',
    label: 'Primary exterior',
  },
  {
    src: '/developments/city-mall-enugu-plaza.png',
    alt: 'City Mall Enugu plaza frontage',
    label: 'Arrival frontage',
  },
  {
    src: '/developments/city-mall-enugu-atrium.png',
    alt: 'City Mall Enugu atrium interior',
    label: 'Atrium interior',
  },
  {
    src: '/developments/city-mall-enugu-boulevard.png',
    alt: 'City Mall Enugu boulevard perspective',
    label: 'Boulevard edge',
  },
  {
    src: '/developments/city-mall-enugu-vertical.png',
    alt: 'City Mall Enugu vertical architectural view',
    label: 'Landmark tower view',
  },
  {
    src: '/developments/city-mall-enugu-tower.png',
    alt: 'City Mall Enugu tower rendering',
    label: 'Vertical prominence',
  },
  {
    src: '/developments/city-mall-enugu-promenade.png',
    alt: 'City Mall Enugu promenade detail',
    label: 'Promenade detail',
  },
  {
    src: '/developments/city-mall-enugu-11.png',
    alt: 'City Mall Enugu concept frontage study',
    label: 'Frontage study',
  },
  {
    src: '/developments/city-mall-enugu-12.png',
    alt: 'City Mall Enugu retail elevation concept',
    label: 'Retail elevation',
  },
  {
    src: '/developments/city-mall-enugu-13.png',
    alt: 'City Mall Enugu urban mall concept',
    label: 'Urban mall view',
  },
  {
    src: '/developments/city-mall-enugu-14.png',
    alt: 'City Mall Enugu commercial facade concept',
    label: 'Commercial facade',
  },
  {
    src: '/developments/city-mall-enugu-16.png',
    alt: 'City Mall Enugu streetscape view',
    label: 'Streetscape',
  },
  {
    src: '/developments/city-mall-enugu-new-2.png',
    alt: 'City Mall Enugu wide atrium and circulation view',
    label: 'Wide interior',
  },
];

export default function EnuguCityMallCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeImage = galleryImages[activeIndex];

  useEffect(() => {
    if (isPaused) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
    }, 4500);

    return () => window.clearInterval(intervalId);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      className="space-y-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-6xl">
        <div className="ring-card overflow-hidden bg-[#0b1428]">
          <div className="relative flex items-center justify-center">
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#09101e]/65 text-sm font-semibold uppercase tracking-[0.14em] text-white backdrop-blur md:left-5"
              aria-label="Show previous City Mall Enugu image"
            >
              ‹
            </button>

          <Image
            src={activeImage.src}
            alt={activeImage.alt}
            width={1800}
            height={1100}
            priority
            className="mx-auto h-[320px] w-full object-cover object-center sm:h-[460px] lg:h-[640px]"
          />

            <button
              type="button"
              onClick={handleNext}
              className="absolute right-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#09101e]/65 text-sm font-semibold uppercase tracking-[0.14em] text-white backdrop-blur md:right-5"
              aria-label="Show next City Mall Enugu image"
            >
              ›
            </button>

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#09101e]/90 via-[#09101e]/25 to-transparent px-5 pb-5 pt-20 sm:px-8 sm:pb-8">
              <p className="section-label text-white/75">City Mall Enugu Gallery</p>
              <p className="mt-2 text-lg font-semibold text-white sm:text-2xl">
                Image {activeIndex + 1} of {galleryImages.length}
              </p>
              <p className="mt-1 text-sm text-white/75">{activeImage.label}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/65">
                {isPaused ? 'Auto slide paused' : 'Auto sliding'}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="overflow-x-auto pb-2">
          <div className="flex w-max min-w-full items-center justify-center gap-2 sm:gap-3">
          {galleryImages.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`shrink-0 overflow-hidden rounded-xl border transition ${
                index === activeIndex
                  ? 'border-[#c9a44b] shadow-[0_0_0_3px_rgba(201,164,75,0.18)]'
                  : 'border-[#0f1f3d]/10'
              }`}
              aria-label={`Show City Mall Enugu image ${index + 1}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={140}
                height={96}
                className="h-16 w-24 object-cover object-center sm:h-20 sm:w-28"
              />
            </button>
          ))}
        </div>
        </div>
      </div>
    </div>
  );
}

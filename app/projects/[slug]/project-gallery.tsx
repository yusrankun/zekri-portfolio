"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type GalleryImage = {
  src: string;
  alt: string;
};

type Props = {
  images: GalleryImage[];
};

export default function ProjectGallery({ images }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = () => setActiveIndex(null);
  const showPrevious = () => {
    if (activeIndex === null || images.length === 0) return;
    setActiveIndex((activeIndex - 1 + images.length) % images.length);
  };
  const showNext = () => {
    if (activeIndex === null || images.length === 0) return;
    setActiveIndex((activeIndex + 1) % images.length);
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  return (
    <>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((image, index) => (
          <button
            key={`${image.src}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Open documentation image ${index + 1}`}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-slate-900 text-left transition hover:border-sky-300/40"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-3 pb-3 pt-8 text-xs text-white opacity-0 transition group-hover:opacity-100">
              View image
            </span>
          </button>
        ))}
      </div>

      {activeIndex !== null && images[activeIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Project image preview"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm md:p-10"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close image preview"
            className="absolute right-5 top-5 z-10 rounded-full border border-white/15 bg-white/10 p-3 text-white transition hover:bg-white/20"
          >
            <X size={20} />
          </button>

          {images.length > 1 && (
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous image"
              className="absolute left-3 z-10 rounded-full border border-white/15 bg-white/10 p-3 text-white transition hover:bg-white/20 md:left-8"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          <div className="relative h-[78vh] w-full max-w-6xl">
            <Image
              src={images[activeIndex].src}
              alt={images[activeIndex].alt}
              fill
              priority
              className="object-contain"
              sizes="100vw"
            />
          </div>

          {images.length > 1 && (
            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="absolute right-3 z-10 rounded-full border border-white/15 bg-white/10 p-3 text-white transition hover:bg-white/20 md:right-8"
            >
              <ChevronRight size={24} />
            </button>
          )}

          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs text-slate-400">
            {activeIndex + 1} / {images.length} · Use ← → to navigate · Esc to close
          </p>
        </div>
      )}
    </>
  );
}

"use client";

import { useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectImage } from "@/lib/projects";

type LightboxProps = {
  /** The list of images in the gallery (used for prev/next navigation). */
  images: ProjectImage[];
  /** Index of the currently open image, or null when the lightbox is closed. */
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

const easing = [0.22, 1, 0.36, 1] as const;

export function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const isOpen = index !== null;

  const goPrev = useCallback(() => {
    if (index === null) return;
    onNavigate((index - 1 + images.length) % images.length);
  }, [index, images.length, onNavigate]);

  const goNext = useCallback(() => {
    if (index === null) return;
    onNavigate((index + 1) % images.length);
  }, [index, images.length, onNavigate]);

  // Keyboard controls: Escape closes, ArrowLeft/ArrowRight navigate.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose, goPrev, goNext]);

  // Lock body scroll while the lightbox is open.
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const current = isOpen ? images[index] : null;

  return (
    <AnimatePresence>
      {isOpen && current ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Image lightbox — ${current.label}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: easing }}
          className="fixed inset-0 z-[80] bg-black/95 backdrop-blur-sm flex flex-col"
          onClick={onClose}
        >
          {/* Top bar */}
          <div
            className="flex items-center justify-between px-4 md:px-8 h-16 md:h-20 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col">
              <span className="text-xs tracking-[0.14em] text-muted-foreground">
                {String((index ?? 0) + 1).padStart(2, "0")} /{" "}
                {String(images.length).padStart(2, "0")}
              </span>
              <span className="text-sm text-foreground mt-1">
                {current.label}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="grid place-items-center h-10 w-10 md:h-12 md:w-12 border border-white/20 text-foreground hover:bg-white hover:text-black transition-colors duration-300"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          {/* Image stage — image is centered and never cropped. */}
          <div
            className="flex-1 min-h-0 flex items-center justify-center px-4 md:px-16 pb-4 md:pb-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Prev */}
            {images.length > 1 ? (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-2 md:left-6 grid place-items-center h-11 w-11 md:h-14 md:w-14 border border-white/20 text-foreground hover:bg-white hover:text-black transition-colors duration-300 z-10"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden />
              </button>
            ) : null}

            <motion.div
              key={current.src}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: easing }}
              className="relative w-full h-full flex items-center justify-center"
            >
              <Image
                src={current.src}
                alt={current.alt}
                width={1600}
                height={1600}
                sizes="100vw"
                priority
                className="max-w-full max-h-full w-auto h-auto object-contain"
              />
            </motion.div>

            {/* Next */}
            {images.length > 1 ? (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-2 md:right-6 grid place-items-center h-11 w-11 md:h-14 md:w-14 border border-white/20 text-foreground hover:bg-white hover:text-black transition-colors duration-300 z-10"
              >
                <ChevronRight className="h-5 w-5" aria-hidden />
              </button>
            ) : null}
          </div>

          {/* Caption */}
          {current.caption ? (
            <div
              className="px-4 md:px-8 pb-6 md:pb-10 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-xs md:text-sm text-muted-foreground max-w-3xl mx-auto text-center leading-relaxed">
                {current.caption}
              </p>
            </div>
          ) : null}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

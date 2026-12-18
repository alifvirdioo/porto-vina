"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import type { ImageRef } from "@/content/types";
import { useT } from "@/i18n/LanguageProvider";
import { ui } from "@/content/ui";

type Props = {
  image: ImageRef | null;
  /** Shared layoutId of the thumbnail, so the image zooms from where it was. */
  layoutId?: string;
  title?: string;
  onClose: () => void;
};

export function Lightbox({ image, layoutId, title, onClose }: Props) {
  const t = useT();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!image) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={title ?? t(image.alt)}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label={t(ui.close)}
            tabIndex={-1}
            className="absolute inset-0 cursor-zoom-out bg-ink/85 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.figure
            layoutId={layoutId}
            className="relative z-10 max-h-full w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
          >
            <Image
              src={image.src}
              alt={t(image.alt)}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 900px, 100vw"
              className="max-h-[78vh] w-full object-contain"
            />
            {(title || image.caption) && (
              <figcaption className="border-t border-mist px-5 py-3 font-sans text-sm font-medium text-graphite">
                {title ?? (image.caption ? t(image.caption) : null)}
              </figcaption>
            )}
          </motion.figure>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t(ui.close)}
            className="absolute right-4 top-4 z-20 grid size-11 place-items-center rounded-full bg-white text-ink shadow-lg transition hover:scale-105"
          >
            <X className="size-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

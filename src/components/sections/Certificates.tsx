"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Maximize2 } from "lucide-react";
import { certificates } from "@/content/site";
import type { Certificate } from "@/content/types";
import { ui } from "@/content/ui";
import { useT } from "@/i18n/LanguageProvider";
import { Lightbox } from "@/components/ui/Lightbox";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Certificates as press credentials: each card flips in, then zooms open on click. */
export function Certificates() {
  const t = useT();
  const [open, setOpen] = useState<Certificate | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="certificates" className="relative overflow-x-clip bg-paper py-24 md:py-32">
      <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading kicker={ui.certKicker} title={ui.certTitle} />
        {/* grid-cols-1 = minmax(0,1fr): without it the long issuer line widens the mobile column past the screen. */}
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, i) => (
            // The flat <li> watches the viewport; only the inner card turns. A card turned edge-on
            // has no visible area, so it must never be the element that decides when to show.
            <motion.li
              key={cert.image.src}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="min-w-0"
              style={{ perspective: 1200 }}
            >
              <motion.div
                variants={{ hidden: { rotateY: -70, opacity: 0 }, show: { rotateY: 0, opacity: 1 } }}
                transition={{ type: "spring", stiffness: 70, damping: 14, delay: (i % 3) * 0.12 }}
                className="relative"
              >
                {/* Lanyard hole of a press pass */}
                <span aria-hidden="true" className="absolute left-1/2 top-2.5 z-10 h-2 w-10 -translate-x-1/2 rounded-full bg-paper-2 ring-1 ring-ink/15" />
                <button
                  type="button"
                  onClick={() => setOpen(cert)}
                  aria-label={`${t(ui.openImage)}: ${t(cert.title)}`}
                  className="group block w-full cursor-zoom-in rounded-3xl border border-mist bg-white p-3 pt-7 text-left shadow-[0_24px_50px_-30px_rgba(18,18,18,0.45)] transition duration-500 hover:-translate-y-1.5 hover:border-ink"
                >
                  <motion.div layoutId={`cert-${cert.image.src}`} className="relative overflow-hidden rounded-2xl bg-paper-2">
                    <Image
                      src={cert.image.src}
                      alt={t(cert.image.alt)}
                      width={cert.image.width}
                      height={cert.image.height}
                      sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw"
                      className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition group-hover:opacity-100">
                      <Maximize2 className="size-4" aria-hidden="true" />
                    </span>
                  </motion.div>
                  <div className="px-2 pb-2 pt-4">
                    <p className="flex items-center justify-between gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-mauve">
                      <span className="truncate">{t(cert.issuer)}</span>
                      <span className="shrink-0 text-stone">{cert.year}</span>
                    </p>
                    <h3 className="mt-1.5 font-sans text-[17px] font-bold leading-snug text-ink">{t(cert.title)}</h3>
                    {cert.detail && <p className="mt-1 font-serif text-sm text-graphite">{t(cert.detail)}</p>}
                  </div>
                </button>
              </motion.div>
            </motion.li>
          ))}
        </ul>
      </div>
      <Lightbox
        image={open?.image ?? null}
        layoutId={open ? `cert-${open.image.src}` : undefined}
        title={open ? `${t(open.title)} — ${open.year}` : undefined}
        onClose={close}
      />
    </section>
  );
}

"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "motion/react";
import { Award, Briefcase, MapPin, Newspaper, ArrowUpRight, Calendar } from "lucide-react";
import { experiences } from "@/content/site";
import type { Experience as ExperienceItem, ImageRef } from "@/content/types";
import { ui } from "@/content/ui";
import { isVisible, useT } from "@/i18n/LanguageProvider";
import { RichText, Txt } from "@/components/ui/Text";
import { Lightbox } from "@/components/ui/Lightbox";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Where each clipping lands on the "desk" at desktop size. */
const clippingLayout = [
  "lg:absolute lg:left-0 lg:top-0 lg:w-[60%] -rotate-3",
  "lg:absolute lg:right-0 lg:top-10 lg:w-[50%] rotate-2",
  "lg:absolute lg:left-[8%] lg:top-[40%] lg:w-[31%] rotate-2",
  "lg:absolute lg:right-[12%] lg:top-[44%] lg:w-[27%] -rotate-3",
];

function Clippings({ images, onOpen }: { images: ImageRef[]; onOpen: (img: ImageRef) => void }) {
  const t = useT();
  return (
    <div className="relative grid grid-cols-2 gap-4 lg:block lg:h-[640px]">
      {images.map((image, i) => (
        <motion.figure
          key={image.src}
          initial={{ opacity: 0, y: -90, scale: 1.08 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 140, damping: 14, delay: 0.15 + i * 0.18 }}
          className={`group z-0 transition-[rotate,translate] duration-500 hover:z-20 hover:rotate-0 ${clippingLayout[i] ?? ""}`}
        >
          <motion.button
            type="button"
            layoutId={`exp-${image.src}`}
            onClick={() => onOpen(image)}
            aria-label={`${t(ui.openImage)}: ${t(image.alt)}`}
            className="block w-full cursor-zoom-in overflow-hidden rounded-xl bg-white p-1.5 shadow-[0_18px_40px_-18px_rgba(18,18,18,0.45)] transition-transform duration-500 group-hover:scale-[1.04]"
          >
            <Image
              src={image.src}
              alt={t(image.alt)}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 320px, 45vw"
              className="h-auto w-full rounded-lg"
            />
          </motion.button>
          {image.caption && (
            <figcaption className="mx-auto -mt-3 w-fit max-w-[92%] rounded-full bg-mist px-3 py-1 text-center font-sans text-[11px] font-semibold leading-tight text-ink shadow-md ring-1 ring-white">
              {t(image.caption)}
            </figcaption>
          )}
        </motion.figure>
      ))}
    </div>
  );
}

function ExperienceCard({ item, featured, onOpen }: { item: ExperienceItem; featured: boolean; onOpen: (img: ImageRef) => void }) {
  const t = useT();
  const results = item.results.filter(isVisible);
  const bullets = item.bullets.filter(isVisible);

  return (
    <div className={`grid gap-10 ${featured ? "lg:grid-cols-[1fr_1.05fr]" : "lg:grid-cols-[1.4fr_1fr]"} lg:items-start`}>
      <motion.article
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="rounded-3xl border border-mist bg-white p-6 shadow-[0_30px_70px_-40px_rgba(18,18,18,0.4)] sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-2">
          {featured && (
            <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-white">
              <span className="size-2 animate-pulse-dot rounded-full bg-mauve-tint" />
              {t(ui.live)}
            </span>
          )}
          {item.badge && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-mauve-tint px-3 py-1 font-sans text-xs font-semibold text-mauve-deep">
              <Award className="size-3.5" aria-hidden="true" />
              {t(item.badge)}
            </span>
          )}
        </div>

        <div className="mt-5 flex items-center gap-4">
          {item.logo ? (
            <Image src={item.logo.src} alt={t(item.logo.alt)} width={56} height={56} className="size-14 shrink-0 object-contain" />
          ) : (
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ink text-white">
              <Briefcase className="size-6" aria-hidden="true" />
            </span>
          )}
          <div>
            <h3 className="font-sans text-2xl font-extrabold leading-tight text-ink">{item.org}</h3>
            <p className="font-sans text-sm font-medium text-mauve">{t(item.role)}</p>
          </div>
        </div>

        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-sans text-xs font-medium text-stone">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-3.5" aria-hidden="true" />
            {t(item.period)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5" aria-hidden="true" />
            {t(item.location)}
          </span>
        </p>

        <p className="mt-5 font-serif text-[15px] leading-relaxed text-graphite">{t(item.summary)}</p>

        {bullets.length > 0 && (
          <ul className="mt-5 grid gap-3">
            {bullets.map((b, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ delay: i * 0.08 }}
                className="flex gap-3 font-serif text-[15px] leading-relaxed text-graphite"
              >
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink" />
                <span>
                  <RichText v={b} />
                </span>
              </motion.li>
            ))}
          </ul>
        )}

        {item.proof && (
          <div className="mt-7 rounded-2xl border-2 border-ink bg-paper p-5">
            <p className="flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-mauve">
              <Newspaper className="size-3.5" aria-hidden="true" />
              {t(item.proof.kicker)}
            </p>
            <p className="mt-2 font-title text-xl leading-snug text-ink sm:text-2xl">{item.proof.title}</p>
            <p className="mt-2 font-sans text-xs text-stone">{t(item.proof.meta)}</p>
            {item.proof.href && (
              <a
                href={item.proof.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-3 inline-flex items-center gap-1 font-sans text-sm font-semibold text-ink underline decoration-mauve decoration-2 underline-offset-4"
              >
                {t(ui.readArticle)}
                <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
          </div>
        )}

        {results.length > 0 && (
          <div className="mt-6">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-stone">{t(ui.results)}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {results.map((r, i) => (
                <li key={i} className="font-sans text-sm">
                  <Txt v={r} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </motion.article>

      {featured ? (
        <div>
          <h4 className="sr-only">{t(ui.coverage)}</h4>
          <Clippings images={item.gallery} onOpen={onOpen} />
        </div>
      ) : (
        item.gallery[0] && (
          <motion.button
            type="button"
            layoutId={`exp-${item.gallery[0].src}`}
            onClick={() => onOpen(item.gallery[0])}
            aria-label={`${t(ui.openImage)}: ${t(item.gallery[0].alt)}`}
            initial={{ opacity: 0, rotate: -8, y: 40 }}
            whileInView={{ opacity: 1, rotate: 2, y: 0 }}
            whileHover={{ rotate: 0, scale: 1.03 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: "spring", stiffness: 140, damping: 15 }}
            className="block cursor-zoom-in overflow-hidden rounded-xl bg-white p-2 shadow-xl lg:mt-10"
          >
            <Image
              src={item.gallery[0].src}
              alt={t(item.gallery[0].alt)}
              width={item.gallery[0].width}
              height={item.gallery[0].height}
              sizes="(min-width: 1024px) 380px, 90vw"
              className="h-auto w-full rounded-lg"
            />
          </motion.button>
        )
      )}
    </div>
  );
}

/** Work experience — "breaking news" timeline whose rule grows as you read. */
export function Experience() {
  const [open, setOpen] = useState<ImageRef | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="experience" className="relative overflow-x-clip bg-paper-2 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading kicker={ui.expKicker} title={ui.expTitle} />

        <div ref={ref} className="relative grid gap-20 pl-6 sm:pl-10">
          <div aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-[2px] bg-ink/10">
            <motion.div style={{ scaleY: line }} className="h-full w-full origin-top bg-ink" />
          </div>
          {experiences.map((item, i) => (
            <div key={item.org} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-6 top-8 size-3.5 -translate-x-[6px] rounded-full border-2 border-ink bg-paper sm:-left-10"
              />
              <ExperienceCard item={item} featured={i === 0} onOpen={setOpen} />
            </div>
          ))}
        </div>
      </div>
      <Lightbox image={open} layoutId={open ? `exp-${open.src}` : undefined} onClose={close} />
    </section>
  );
}

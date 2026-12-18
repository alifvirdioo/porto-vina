"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { education } from "@/content/site";
import { ui } from "@/content/ui";
import { useLanguage, useT } from "@/i18n/LanguageProvider";
import { Marker } from "@/components/ui/Text";
import { SectionHeading } from "@/components/ui/SectionHeading";

const tilts = ["-rotate-3", "rotate-2", "-rotate-1"];

/** Education as a "byline": degree card with a highlighted thesis, plus a photo strip. */
export function Education() {
  const t = useT();
  const { locale } = useLanguage();

  return (
    <section id="education" className="relative overflow-hidden bg-paper py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <SectionHeading kicker={ui.eduKicker} title={ui.eduTitle} />

          <motion.article
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl border border-mist bg-white p-6 shadow-[0_20px_60px_-30px_rgba(18,18,18,0.35)] sm:p-8"
          >
            <div className="flex items-start gap-4">
              <Image
                src={education.logo.src}
                alt={t(education.logo.alt)}
                width={education.logo.width}
                height={education.logo.height}
                className="size-16 shrink-0 object-contain"
              />
              <div>
                <p className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-mauve">
                  <GraduationCap className="size-4" aria-hidden="true" />
                  {education.years}
                </p>
                <h3 className="mt-1 font-sans text-2xl font-extrabold leading-tight text-ink">
                  {t(education.degree)} <span className="font-medium text-stone">({education.title})</span>
                </h3>
                <p className="mt-1 font-serif text-[15px] text-graphite">{education.university}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-ink px-4 py-1.5 font-sans text-sm font-bold text-white">
                {t(ui.gpa)} {locale === "id" ? education.gpa : education.gpaEn}
              </span>
            </div>

            <div className="mt-7 border-t border-dashed border-ink/20 pt-6">
              <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-stone">{t(education.thesisLabel)}</p>
              <p className="mt-2 font-serif text-lg italic leading-relaxed text-ink">
                “<Marker className="font-normal">{t(education.thesis)}</Marker>”
              </p>
              <p className="mt-3 font-sans text-sm text-graphite">{t(education.thesisNote)}</p>
              <a
                href={education.thesisHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-ink underline decoration-mauve decoration-2 underline-offset-4"
              >
                {t(ui.readThesis)}
                <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </motion.article>

          <p className="mt-5 font-sans text-sm text-stone">
            <span className="font-semibold text-graphite">{t(ui.previousEdu)}:</span> {t(education.previous)}
          </p>
        </div>

        {/* Photo strip pinned like clippings on the corkboard. */}
        <div className="relative grid grid-cols-2 gap-4 sm:gap-5">
          {education.gallery.map((photo, i) => (
            <motion.figure
              key={photo.src}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: "spring", stiffness: 120, damping: 16, delay: i * 0.15 }}
              className={`overflow-hidden rounded-2xl bg-white p-2 shadow-xl shadow-ink/10 transition-transform duration-500 hover:z-10 hover:rotate-0 hover:scale-[1.03] ${tilts[i]} ${
                i === 0 ? "row-span-2" : ""
              }`}
            >
              <Image
                src={photo.src}
                alt={t(photo.alt)}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 260px, 45vw"
                className="h-full w-full rounded-xl object-cover"
              />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

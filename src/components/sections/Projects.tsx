"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Mic, MonitorSmartphone, Presentation } from "lucide-react";
import { projects, publications } from "@/content/site";
import type { Project } from "@/content/types";
import { ui } from "@/content/ui";
import { isVisible, useT } from "@/i18n/LanguageProvider";
import { Txt } from "@/components/ui/Text";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Deterministic bar heights (no Math.random, so server and client render the same).
const WAVE = [0.4, 0.75, 0.55, 1, 0.65, 0.85, 0.35, 0.7, 0.95, 0.5, 0.8, 0.45, 0.9, 0.6, 0.38, 0.72, 0.58, 0.88];

function Waveform() {
  return (
    <span aria-hidden="true" className="flex h-8 items-center gap-[3px]">
      {WAVE.map((h, i) => (
        <span
          key={i}
          className="w-[3px] origin-center animate-wave rounded-full bg-white"
          style={{ height: `${h * 100}%`, animationDelay: `${(i % 6) * 0.12}s` }}
        />
      ))}
    </span>
  );
}

const variantIcon = { speaker: Presentation, podcast: Mic, trainer: MonitorSmartphone };

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const t = useT();
  const Icon = variantIcon[project.variant];
  const wide = project.variant === "podcast";

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className={`group flex flex-col overflow-hidden rounded-3xl border border-mist bg-white ${wide ? "lg:col-span-2 lg:flex-row" : ""}`}
    >
      <div className={`relative overflow-hidden ${wide ? "aspect-[16/10] lg:aspect-auto lg:w-[55%]" : "aspect-[4/3]"}`}>
        <Image
          src={project.image.src}
          alt={t(project.image.alt)}
          fill
          sizes={wide ? "(min-width: 1024px) 600px, 100vw" : "(min-width: 1024px) 400px, 100vw"}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-white text-ink">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          {project.variant === "podcast" && <Waveform />}
        </div>
      </div>

      <div className={`flex flex-1 flex-col p-6 sm:p-7 ${wide ? "lg:justify-center" : ""}`}>
        <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-mauve">{t(project.kicker)}</p>
        <h3 className="mt-2 font-title text-2xl leading-tight text-ink sm:text-[26px]">{t(project.title)}</h3>
        <p className="mt-2 font-sans text-sm font-medium text-stone">{t(project.venue)}</p>
        <ul className="mt-4 grid gap-2">
          {project.bullets.map((b, i) => (
            <li key={i} className="flex gap-2.5 font-serif text-[14.5px] leading-relaxed text-graphite">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-ink" />
              {t(b)}
            </li>
          ))}
        </ul>
        {isVisible(project.result) && (
          <p className="mt-5 font-sans text-sm">
            <span className="font-semibold text-ink">{t(ui.result)}:</span> <Txt v={project.result} />
          </p>
        )}
      </div>
    </motion.article>
  );
}

/** Projects as feature stories + journal publications that unfold like paper. */
export function Projects() {
  const t = useT();
  return (
    <section id="projects" className="relative overflow-x-clip bg-paper-2 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading kicker={ui.projKicker} title={ui.projTitle} />
        <div className="grid gap-6 lg:grid-flow-row-dense lg:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={i} project={p} index={i} />
          ))}
        </div>

        <div className="mt-28">
          <SectionHeading kicker={ui.pubKicker} title={ui.pubTitle} />
          <div className="grid gap-10 md:grid-cols-2 md:divide-x md:divide-ink/15">
            {publications.map((pub, i) => (
              <article key={pub.href} className={`grid grid-cols-[120px_1fr] gap-5 sm:grid-cols-[150px_1fr] ${i === 1 ? "md:pl-10" : ""}`}>
                {/* The flat wrapper watches the viewport; the folded cover alone has almost no area. */}
                <motion.div
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  style={{ perspective: 900 }}
                >
                  <motion.a
                    href={pub.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t(ui.readArticle)}: ${pub.title}`}
                    variants={{ hidden: { rotateX: -80, opacity: 0 }, show: { rotateX: 0, opacity: 1 } }}
                    whileHover={{ y: -6, rotate: -1.5 }}
                    transition={{ type: "spring", stiffness: 90, damping: 14, delay: i * 0.15 }}
                    style={{ transformOrigin: "top center" }}
                    className="block overflow-hidden rounded-md bg-white p-1 shadow-[0_20px_40px_-20px_rgba(18,18,18,0.55)]"
                  >
                    <Image
                      src={pub.cover.src}
                      alt={t(pub.cover.alt)}
                      width={pub.cover.width}
                      height={pub.cover.height}
                      sizes="150px"
                      className="h-auto w-full"
                    />
                  </motion.a>
                </motion.div>
                <div>
                  <p className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-ink px-3 py-1 font-sans text-[11px] font-bold tracking-wider text-white">{pub.index}</span>
                    <span className="font-sans text-xs font-semibold text-stone">{pub.year}</span>
                  </p>
                  <h3 className="mt-3 font-serif text-[17px] leading-snug text-ink">{pub.title}</h3>
                  <p className="mt-2 font-sans text-xs text-stone">
                    {t(pub.journal)} · {t(pub.note)}
                  </p>
                  <a
                    href={pub.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-4 inline-flex items-center gap-1.5 rounded-full border border-ink px-4 py-2 font-sans text-xs font-bold text-ink transition hover:bg-ink hover:text-white"
                  >
                    {t(ui.readArticle)}
                    <ArrowUpRight className="size-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

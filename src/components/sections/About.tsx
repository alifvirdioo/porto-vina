"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { about, facts, profile } from "@/content/site";
import { ui } from "@/content/ui";
import { useT } from "@/i18n/LanguageProvider";
import { CountUp } from "@/components/ui/CountUp";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Ink-print reveal: content is uncovered left-to-right like a fresh print run. */
const inkReveal = {
  hidden: { clipPath: "inset(0 100% 0 0)", opacity: 0.4 },
  show: { clipPath: "inset(0 0% 0 0)", opacity: 1 },
};

export function About() {
  const t = useT();
  const lede = t(about.lede);

  return (
    <section id="about" className="relative overflow-x-clip bg-paper py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[1.25fr_0.9fr] lg:gap-20">
        <div>
          <SectionHeading kicker={ui.aboutKicker} title={ui.aboutTitle} />

          {/* The lede — newspaper opening paragraph with a drop cap. */}
          {/* The observer sits on an unclipped wrapper: a fully clipped element never reports as visible. */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
          <motion.p
            variants={inkReveal}
            transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
            className="font-serif text-[17px] leading-[1.85] text-graphite first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-ink md:text-lg"
          >
            {lede}
          </motion.p>
          </motion.div>
          <p className="mt-3 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-stone">
            — {t(profile.location)}
          </p>

          <h3 className="mt-12 font-sans text-sm font-bold uppercase tracking-[0.2em] text-ink">{t(ui.strengthsTitle)}</h3>
          <ol className="mt-5 grid gap-4 sm:grid-cols-3">
            {about.strengths.map((s, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="group rounded-2xl border border-mist bg-white p-5 transition hover:-translate-y-1 hover:border-ink hover:shadow-xl hover:shadow-ink/5"
              >
                <span className="font-display text-3xl text-mauve">0{i + 1}</span>
                <p className="mt-2 font-sans text-[15px] font-bold leading-snug text-ink">{t(s.title)}</p>
                <p className="mt-2 font-serif text-sm leading-relaxed text-graphite">{t(s.body)}</p>
              </motion.li>
            ))}
          </ol>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Traits">
            {about.traits.map((trait, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="rounded-full bg-ink px-4 py-1.5 font-sans text-xs font-semibold text-white"
              >
                {t(trait)}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Portrait over a slowly morphing grey blob, as in the PDF. */}
        <div className="relative mx-auto w-full max-w-sm self-center lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute inset-x-[6%] bottom-0 top-[18%] animate-blob bg-gradient-to-br from-stone to-graphite"
          />
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <Image
              src={profile.aboutPortrait.src}
              alt={t(profile.aboutPortrait.alt)}
              width={profile.aboutPortrait.width}
              height={profile.aboutPortrait.height}
              sizes="(min-width: 1024px) 420px, 80vw"
              className="h-auto w-full"
            />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="absolute -left-2 bottom-8 flex items-center gap-2 rounded-full bg-white px-4 py-2 font-sans text-xs font-semibold text-ink shadow-lg sm:left-0"
          >
            <span className="size-2.5 animate-pulse-dot rounded-full bg-mauve" />
            {t(profile.status)}
          </motion.p>
        </div>
      </div>

      {/* Key facts strip — the stats box of a news page. */}
      <div className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
        <h3 className="sr-only">{t(ui.factsTitle)}</h3>
        <dl className="grid grid-cols-2 border-y-2 border-ink md:grid-cols-4">
          {facts.map((fact, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ delay: i * 0.1 }}
              className={`flex flex-col-reverse gap-1 px-4 py-6 md:px-6 ${i % 2 === 1 ? "border-l border-ink/15" : ""} ${
                i >= 2 ? "border-t border-ink/15 md:border-t-0" : ""
              } ${i === 2 ? "md:border-l" : ""}`}
            >
              <dt className="font-sans text-xs font-medium uppercase tracking-wider text-stone">{t(fact.label)}</dt>
              <dd className="font-display text-4xl text-ink md:text-5xl">
                <CountUp value={fact.value} decimals={fact.decimals} prefix={fact.prefix} suffix={fact.suffix} />
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}

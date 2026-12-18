"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { contact, profile } from "@/content/site";
import { ui } from "@/content/ui";
import { useT } from "@/i18n/LanguageProvider";

const WORD = "PORTFOLIO".split("");

/** Breaking-news style ticker along the bottom of the "front page". */
function Ticker() {
  const t = useT();
  const items = [...profile.pillars, ...profile.targetRoles];
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <li key={i} className="flex items-center whitespace-nowrap">
          <span className="px-6 font-sans text-sm font-semibold tracking-wide text-white sm:text-base">{t(item)}</span>
          <span aria-hidden="true" className="inline-block animate-spin-slow text-2xl leading-none text-white/60">
            ✱
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div
      className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-r from-ink via-graphite to-stone py-3.5 [clip-path:polygon(0_14%,100%_0,100%_100%,0_100%)] sm:py-4"
      aria-label={t(ui.lookingFor)}
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export function Hero() {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const wordY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const wordOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-paper pb-24 pt-24 sm:pt-28 lg:pb-0"
    >
      <div aria-hidden="true" className="dot-grid absolute inset-0 -z-10 opacity-80" />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[38%] -z-10 aspect-square w-[min(110vw,900px)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(131,97,102,0.14),transparent_62%)]"
      />

      {/* Front-page masthead: the year line and the stamped headline. */}
      <motion.div style={{ y: wordY, opacity: wordOpacity }} className="relative mx-auto w-full max-w-7xl px-4 sm:px-6">
        <p className="flex items-center gap-3 font-sans text-lg font-extrabold tracking-wide text-ink sm:text-2xl">
          <span className="sr-only">{profile.years}</span>
          <span aria-hidden="true" className="flex">
            {profile.years.split("").map((ch, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 + i * 0.07, duration: 0.01 }}
              >
                {ch}
              </motion.span>
            ))}
            <motion.span
              className="ml-0.5 inline-block w-[2px] bg-ink"
              initial={{ opacity: 1 }}
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
            />
          </span>
          <span className="h-px flex-1 bg-ink/20" />
          <span className="hidden font-sans text-xs font-semibold uppercase tracking-[0.3em] text-stone sm:block">
            {t(ui.heroKicker)} · {profile.name}
          </span>
        </p>

        <div
          aria-hidden="true"
          className="mt-1 flex select-none justify-between font-display text-[21.5vw] leading-[0.86] text-ink drop-shadow-[0_6px_0_rgba(18,18,18,0.08)] lg:text-[15.5rem] xl:text-[17rem]"
        >
          {WORD.map((letter, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ y: -140, opacity: 0, scale: 1.5, rotate: i % 2 ? 6 : -6 }}
              animate={{ y: 0, opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 520, damping: 24, mass: 0.9, delay: 0.15 + i * 0.06 }}
            >
              {letter}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Cut-out portrait stepping in front of the headline, as on the PDF cover. */}
      <motion.div
        style={{ y: photoY }}
        className="pointer-events-none relative z-10 mx-auto -mt-[12vw] w-[min(40vw,190px)] sm:w-[min(34vw,230px)] lg:absolute lg:inset-x-0 lg:bottom-10 lg:mt-0 lg:w-[min(24vw,calc(68svh*0.431))]"
      >
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={profile.heroPortrait.src}
            alt={t(profile.heroPortrait.alt)}
            width={profile.heroPortrait.width}
            height={profile.heroPortrait.height}
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 300px, 40vw"
            className="h-auto w-full drop-shadow-[0_24px_30px_rgba(18,18,18,0.25)]"
          />
        </motion.div>
      </motion.div>

      {/* Byline + intro + calls to action. */}
      <div className="relative z-20 mx-auto mt-6 grid w-full max-w-7xl gap-6 px-4 sm:px-6 lg:mt-auto lg:grid-cols-[1fr_minmax(0,30vw)_1fr] lg:items-end lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="order-2 rounded-3xl bg-paper/85 p-5 backdrop-blur-sm lg:order-1 lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
        >
          <p className="max-w-sm font-serif text-[15px] leading-relaxed text-graphite">{t(profile.tagline)}</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a
              href="#experience"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 font-sans text-sm font-semibold text-white transition hover:bg-mauve"
            >
              {t(ui.heroCtaWork)}
              <ArrowDown className="size-4 transition group-hover:translate-y-0.5" />
            </a>
            <a
              href={contact.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/80 px-5 py-3 font-sans text-sm font-semibold text-ink transition hover:bg-ink hover:text-white"
            >
              <Download className="size-4" />
              {t(ui.heroCtaCv)}
            </a>
          </div>
        </motion.div>

        <div className="hidden lg:order-2 lg:block" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.25 }}
          className="order-1 text-center lg:order-3 lg:text-right"
        >
          <h1 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">
            {profile.name}, <span className="whitespace-nowrap">{profile.credential}</span>
          </h1>
          <p className="mt-2 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-mauve">
            {profile.pillars.map((p) => t(p)).join(" · ")}
          </p>
          <a
            href="#contact"
            className="group mt-3 inline-flex items-center gap-1 font-sans text-sm font-semibold text-ink underline decoration-mauve decoration-2 underline-offset-4"
          >
            {t(ui.heroCtaContact)}
            <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>

      <Ticker />
    </section>
  );
}

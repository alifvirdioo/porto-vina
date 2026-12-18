"use client";

import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play, Radio } from "lucide-react";
import { activities } from "@/content/site";
import type { Activity } from "@/content/types";
import { ui } from "@/content/ui";
import { useT } from "@/i18n/LanguageProvider";
import { RichText } from "@/components/ui/Text";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STORY_MS = 4500;

/** Instagram-story style viewer inside a phone frame, with auto-advancing progress bars. */
function StoryPhone({ activity }: { activity: Activity }) {
  const t = useT();
  const reduce = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const stories = activity.stories;
  // The progress bar's CSS animation drives auto-advance (onAnimationEnd), so pausing
  // simply freezes the bar and no timers are needed.
  const autoplay = !reduce && stories.length > 1;

  const go = (delta: number) => setIndex((i) => (i + delta + stories.length) % stories.length);
  const story = stories[index];

  return (
    <div className="relative mx-auto w-full max-w-[300px]">
      <div className="relative aspect-[9/17] overflow-hidden rounded-[2.4rem] border-[10px] border-ink bg-ink shadow-[0_40px_80px_-30px_rgba(18,18,18,0.6)]">
        {/* Progress bars */}
        <div className="absolute inset-x-3 top-3 z-20 flex gap-1">
          {stories.map((s, i) => (
            <span key={s.src} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35">
              {i < index && <span className="block h-full w-full bg-white" />}
              {i === index && (
                <span
                  key={`${activity.id}-${index}`}
                  data-paused={paused}
                  onAnimationEnd={() => go(1)}
                  style={{ ["--story-duration" as string]: `${STORY_MS}ms` }}
                  className={`block h-full w-full bg-white ${autoplay ? "story-bar" : ""}`}
                />
              )}
            </span>
          ))}
        </div>
        <div className="absolute inset-x-3 top-6 z-20 flex items-center gap-2 pt-1">
          <span className="grid size-7 place-items-center rounded-full bg-white font-display text-xs text-ink">V</span>
          <span className="font-sans text-[11px] font-semibold text-white drop-shadow">{t(activity.tab)}</span>
          <span className="ml-auto rounded bg-mauve px-1.5 py-0.5 font-sans text-[9px] font-bold uppercase tracking-wider text-white">
            {t(ui.onAir)}
          </span>
        </div>

        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={story.src}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 grid place-items-center bg-graphite"
          >
            {story.height < story.width * 1.4 && (
              // Landscape or square media: blurred copy fills the frame behind it, like Instagram does.
              <Image src={story.src} alt="" fill sizes="300px" className="scale-125 object-cover opacity-70 blur-xl" />
            )}
            <Image
              src={story.src}
              alt={t(story.alt)}
              fill
              sizes="300px"
              className={story.height >= story.width * 1.4 ? "object-cover" : "object-contain drop-shadow-2xl"}
            />
          </motion.div>
        </AnimatePresence>

        {/* Tap zones, like the real thing. */}
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={t(ui.prevStory)}
          className="absolute inset-y-0 left-0 z-10 w-1/3 cursor-w-resize"
        />
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={t(ui.nextStory)}
          className="absolute inset-y-0 right-0 z-10 w-2/3 cursor-e-resize"
        />
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={t(ui.prevStory)}
          className="grid size-9 place-items-center rounded-full border border-ink/15 bg-white text-ink transition hover:bg-ink hover:text-white"
        >
          <ChevronLeft className="size-4" />
        </button>
        {autoplay && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={t(paused ? ui.playStory : ui.pauseStory)}
            className="grid size-9 place-items-center rounded-full border border-ink/15 bg-white text-ink transition hover:bg-ink hover:text-white"
          >
            {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
          </button>
        )}
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={t(ui.nextStory)}
          className="grid size-9 place-items-center rounded-full border border-ink/15 bg-white text-ink transition hover:bg-ink hover:text-white"
        >
          <ChevronRight className="size-4" />
        </button>
        <span className="ml-2 font-sans text-xs tabular-nums text-stone" aria-live="polite">
          {index + 1} / {stories.length}
        </span>
      </div>
    </div>
  );
}

/** College activities — a broadcast control room: switch channels, watch the stories. */
export function Activities() {
  const t = useT();
  const [activeId, setActiveId] = useState(activities[0].id);
  const active = activities.find((a) => a.id === activeId) ?? activities[0];

  return (
    <section id="activities" className="relative overflow-hidden bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading kicker={ui.actKicker} title={ui.actTitle} />
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-10 inline-flex animate-onair items-center gap-2 rounded-lg bg-ink px-4 py-2 font-sans text-sm font-bold uppercase tracking-[0.3em] text-white md:mb-14"
          >
            <Radio className="size-4 text-mauve-tint" aria-hidden="true" />
            {t(ui.onAir)}
          </motion.span>
        </div>

        {/* Channel switcher */}
        <LayoutGroup id="activity-tabs">
          <div role="tablist" aria-label={t(ui.actKicker)} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
            {activities.map((a) => {
              const selected = a.id === activeId;
              return (
                <button
                  key={a.id}
                  type="button"
                  role="tab"
                  id={`tab-${a.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${a.id}`}
                  onClick={() => setActiveId(a.id)}
                  className={`relative shrink-0 rounded-full border px-5 py-2.5 font-sans text-sm font-semibold transition-colors ${
                    selected ? "border-ink text-white" : "border-ink/15 bg-white text-ink hover:border-ink"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="activity-tab"
                      className="absolute inset-0 -z-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">
                    {t(a.tab)} <span className="font-normal opacity-70">· {t(a.year)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <div className="mt-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              role="tabpanel"
              id={`panel-${active.id}`}
              aria-labelledby={`tab-${active.id}`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35 }}
              className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center"
            >
              <div className="rounded-3xl bg-gradient-to-br from-mist via-paper-2 to-white p-6 sm:p-9">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-mauve">{t(active.org)}</p>
                <h3 className="mt-3 font-sans text-2xl font-extrabold leading-tight text-ink sm:text-3xl">{t(active.role)}</h3>
                <p className="mt-2 font-display text-lg tracking-wide text-stone">{t(active.year)}</p>
                <ul className="mt-6 grid gap-3.5">
                  {active.bullets.map((b, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.08 }}
                      className="flex gap-3 font-serif text-[15px] leading-relaxed text-graphite"
                    >
                      <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-mauve" />
                      <span>
                        <RichText v={b} />
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <StoryPhone key={active.id} activity={active} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import {
  Brain,
  Download,
  FileText,
  Handshake,
  LayoutGrid,
  MessagesSquare,
  Mic,
  Newspaper,
  PenLine,
  Presentation,
  Puzzle,
  Search,
  Share2,
  Users,
  type LucideIcon,
} from "lucide-react";
import { contact, hardSkills, languages, softSkills, tools } from "@/content/site";
import type { Skill } from "@/content/types";
import { ui } from "@/content/ui";
import { useT } from "@/i18n/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconMap: Record<string, LucideIcon> = {
  Brain,
  FileText,
  Handshake,
  LayoutGrid,
  MessagesSquare,
  Mic,
  Newspaper,
  PenLine,
  Presentation,
  Puzzle,
  Search,
  Share2,
  Users,
};

const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };

/** Press-tag "stamp": drops in slightly oversized and tilted, then settles. */
const stamp: Variants = {
  hidden: { opacity: 0, scale: 1.15, rotate: -4 },
  show: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring", stiffness: 420, damping: 18 } },
};

function SkillColumn({ title, skills }: { title: string; skills: Skill[] }) {
  const t = useT();
  return (
    <div className="rounded-3xl bg-gradient-to-b from-mist to-paper-2 p-5 sm:p-6">
      <h3 className="flex items-center gap-2 font-sans text-lg font-extrabold text-ink">
        <span className="grid size-9 place-items-center rounded-full bg-white shadow-sm">
          <PenLine className="size-4" aria-hidden="true" />
        </span>
        {title}
      </h3>
      <motion.ul
        variants={list}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-5 grid gap-2.5"
      >
        {skills.map((skill, i) => {
          const Icon = iconMap[skill.icon] ?? PenLine;
          return (
            <motion.li
              key={i}
              variants={stamp}
              className="group flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-4 shadow-sm transition-colors duration-300 hover:bg-ink"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-paper-2 text-ink transition-colors group-hover:bg-white/15 group-hover:text-white">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-sans text-sm font-semibold leading-tight text-ink transition-colors group-hover:text-white">
                  {t(skill.name)}
                </span>
                {skill.usedIn && (
                  <span className="block truncate font-sans text-[11px] text-stone transition-colors group-hover:text-white/70">
                    {t(ui.usedIn)}: {t(skill.usedIn)}
                  </span>
                )}
              </span>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
}

export function Skills() {
  const t = useT();
  return (
    <section id="skills" className="relative overflow-x-clip bg-paper py-24 md:py-32">
      <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading kicker={ui.skillsKicker} title={ui.skillsTitle} />

        <div className="grid gap-5 lg:grid-cols-3">
          <SkillColumn title={t(ui.hardSkills)} skills={hardSkills} />
          <SkillColumn title={t(ui.softSkills)} skills={softSkills} />

          <div className="grid gap-5">
            <div className="rounded-3xl border border-mist bg-white p-5 sm:p-6">
              <h3 className="font-sans text-lg font-extrabold text-ink">{t(ui.software)}</h3>
              <div className="mt-4 grid gap-4">
                {tools.map((group, gi) => (
                  <div key={gi}>
                    <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-stone">{t(group.group)}</p>
                    <motion.ul
                      variants={list}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true }}
                      className="mt-2 flex flex-wrap gap-1.5"
                    >
                      {group.items.map((item, ii) => (
                        <motion.li key={item} variants={stamp}>
                          {/* Gentle float, on its own element so it never fights the stamp entrance. */}
                          <motion.span
                            animate={{ y: [0, -3, 0] }}
                            transition={{ repeat: Infinity, duration: 3.2, delay: (gi + ii) * 0.35, ease: "easeInOut" }}
                            className="block rounded-lg border border-ink/10 bg-paper-2 px-3 py-1.5 font-sans text-xs font-semibold text-ink"
                          >
                            {item}
                          </motion.span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  </div>
                ))}
              </div>

              <h3 className="mt-6 font-sans text-lg font-extrabold text-ink">{t(ui.languages)}</h3>
              <ul className="mt-3 grid gap-2">
                {languages.map((lang, i) => (
                  <li key={i} className="flex flex-wrap items-baseline justify-between gap-x-3 font-sans text-sm">
                    <span className="font-semibold text-ink">{t(lang.name)}</span>
                    <span className="text-stone">{t(lang.level)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 rounded-3xl bg-ink p-5 text-white sm:p-6"
            >
              <Image
                src={contact.cvQr.src}
                alt={t(contact.cvQr.alt)}
                width={contact.cvQr.width}
                height={contact.cvQr.height}
                className="size-24 shrink-0 rounded-xl bg-white p-1.5"
              />
              <div>
                <h3 className="font-title text-2xl">{t(ui.cvTitle)}</h3>
                <p className="mt-1 font-sans text-xs leading-relaxed text-white/70">{t(ui.cvBody)}</p>
                <a
                  href={contact.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-sans text-xs font-bold text-ink transition hover:bg-mauve-tint"
                >
                  <Download className="size-3.5" aria-hidden="true" />
                  {t(ui.heroCtaCv)}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

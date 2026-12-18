"use client";

import { motion } from "motion/react";
import { Megaphone, Newspaper, PenLine, FileText, Share2 } from "lucide-react";
import { roleFit } from "@/content/site";
import { ui } from "@/content/ui";
import { useT } from "@/i18n/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = [Share2, Newspaper, PenLine, FileText, Megaphone];

/** "Desk assignment" board: every target role mapped to real evidence. */
export function RoleFit() {
  const t = useT();
  return (
    <section id="role-fit" aria-label={t(ui.roleTitle)} className="relative overflow-x-clip bg-paper-2 py-24 md:py-28">
      <div aria-hidden="true" className="dot-grid absolute inset-0 opacity-50" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading kicker={ui.roleKicker} title={ui.roleTitle} intro={ui.roleIntro} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {roleFit.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border border-mist bg-white p-6 transition-colors duration-500 hover:border-ink hover:bg-ink ${
                  i < 3 ? "lg:col-span-2" : "lg:col-span-3"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-mauve transition-transform duration-500 group-hover:scale-x-100"
                />
                <div className="flex items-center justify-between">
                  <span className="font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-stone transition-colors group-hover:text-white/60">
                    {t(ui.desk)} {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="grid size-10 place-items-center rounded-full bg-paper-2 text-ink transition-colors group-hover:bg-white/10 group-hover:text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-6 font-sans text-xl font-extrabold text-ink transition-colors group-hover:text-white">
                  {t(item.role)}
                </h3>
                <p className="mt-3 flex-1 font-serif text-[15px] leading-relaxed text-graphite transition-colors group-hover:text-white/80">
                  {t(item.proof)}
                </p>
                <p className="mt-5 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-mauve transition-colors group-hover:text-mauve-tint">
                  {t(ui.evidence)}
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {item.evidence.map((e, j) => (
                    <li
                      key={j}
                      className="rounded-full border border-ink/15 px-3 py-1 font-sans text-xs font-medium text-ink transition-colors group-hover:border-white/25 group-hover:text-white"
                    >
                      {t(e)}
                    </li>
                  ))}
                </ul>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

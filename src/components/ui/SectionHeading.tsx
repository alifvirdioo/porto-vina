"use client";

import { motion } from "motion/react";
import type { L } from "@/content/types";
import { Txt } from "./Text";

type Props = {
  kicker: L;
  title: L;
  intro?: L;
  invert?: boolean;
  align?: "left" | "center";
};

/** Section title in the PDF style: "◄ KICKER", big title, and an ink rule that draws in. */
export function SectionHeading({ kicker, title, intro, invert = false, align = "left" }: Props) {
  const center = align === "center";
  return (
    <header className={`mb-10 md:mb-14 ${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      <motion.p
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5 }}
        className={`flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.25em] ${
          center ? "justify-center" : ""
        } ${invert ? "text-mauve-tint" : "text-mauve"}`}
      >
        <span aria-hidden="true" className="inline-block border-y-[6px] border-r-[10px] border-y-transparent border-r-current" />
        <Txt v={kicker} />
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, delay: 0.05 }}
        className={`mt-3 font-sans text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl ${
          invert ? "text-white" : "text-ink"
        }`}
      >
        <Txt v={title} />
      </motion.h2>
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className={`mt-5 block h-[3px] w-24 ${center ? "mx-auto origin-center" : "origin-left"} ${
          invert ? "bg-white" : "bg-ink"
        }`}
      />
      {intro && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className={`mt-5 font-serif text-base leading-relaxed md:text-lg ${invert ? "text-white/80" : "text-graphite"}`}
        >
          <Txt v={intro} />
        </motion.p>
      )}
    </header>
  );
}

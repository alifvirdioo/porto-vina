"use client";

import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";
import { useLanguage } from "@/i18n/LanguageProvider";

type Props = { value: number; decimals?: number; prefix?: string; suffix?: string };

/** Number that counts up when scrolled into view (like a live tally board). */
export function CountUp({ value, decimals = 0, prefix = "", suffix = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = usePrefersReducedMotion();
  const { locale } = useLanguage();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const format = (n: number) =>
      `${prefix}${n.toLocaleString(locale === "id" ? "id-ID" : "en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}${suffix}`;

    if (!inView || reduce) {
      node.textContent = format(inView || reduce ? value : 0);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (n) => {
        node.textContent = format(n);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, decimals, prefix, suffix, locale]);

  // Server/first render shows the final value so no-JS readers and crawlers see real numbers.
  return (
    <span ref={ref} className="tabular-nums">
      {`${prefix}${value.toFixed(decimals)}${suffix}`}
    </span>
  );
}

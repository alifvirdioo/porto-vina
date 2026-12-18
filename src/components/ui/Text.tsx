"use client";

import { Fragment, useRef } from "react";
import { useInView } from "motion/react";
import type { L } from "@/content/types";
import { isVisible, useT } from "@/i18n/LanguageProvider";
import { isPlaceholder } from "@/lib/config";

/**
 * Renders a bilingual text for the active locale.
 * Placeholders are outlined in development and hidden in production.
 */
export function Txt({ v }: { v: L }) {
  const t = useT();
  if (!isVisible(v)) return null;
  const text = t(v);
  if (isPlaceholder(text)) {
    return (
      <span className="placeholder-text" title="Placeholder — edit src/content/site.ts">
        {text}
      </span>
    );
  }
  return <>{text}</>;
}

/** Highlighter-marker span that sweeps in when scrolled into view. */
export function Marker({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  return (
    <span ref={ref} data-on={inView} className={`marker font-semibold text-ink ${className}`}>
      {children}
    </span>
  );
}

/** Renders text where **words** become highlighted markers. */
export function RichText({ v }: { v: L }) {
  const t = useT();
  if (!isVisible(v)) return null;
  const text = t(v);
  if (isPlaceholder(text)) return <Txt v={v} />;
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? <Marker key={i}>{part}</Marker> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}

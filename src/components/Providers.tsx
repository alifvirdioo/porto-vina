"use client";

import { MotionConfig } from "motion/react";
import { LanguageProvider } from "@/i18n/LanguageProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      {/* "user": honour the OS "reduce motion" setting for every motion component. */}
      <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </MotionConfig>
    </LanguageProvider>
  );
}

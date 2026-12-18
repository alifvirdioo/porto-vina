"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { Languages, Menu, X } from "lucide-react";
import { nav, ui } from "@/content/ui";
import { useLanguage, useT } from "@/i18n/LanguageProvider";

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const sectionIds = nav.map((item) => item.id);

function LangToggle({ className = "" }: { className?: string }) {
  const { locale, toggle } = useLanguage();
  const t = useT();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t(ui.switchLanguage)}
      title={t(ui.switchLanguage)}
      className={`relative flex h-9 items-center gap-1 rounded-full bg-white/10 px-1 font-sans text-xs font-bold text-white transition hover:bg-white/20 ${className}`}
    >
      <Languages className="ml-1.5 size-3.5" aria-hidden="true" />
      {(["id", "en"] as const).map((code) => (
        <span key={code} className="relative grid h-7 w-8 place-items-center uppercase">
          {locale === code && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 rounded-full bg-white"
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
            />
          )}
          <span className={`relative ${locale === code ? "text-ink" : "text-white/70"}`}>{code}</span>
        </span>
      ))}
    </button>
  );
}

export function Navbar() {
  const t = useT();
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] rounded-full bg-ink px-4 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t(ui.skipToContent)}
      </a>

      {/* Reading progress — the "ink" bar. */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-mauve"
      />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="fixed inset-x-0 top-3 z-[60] px-3 sm:top-4 sm:px-6"
      >
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full border border-white/10 py-1.5 pl-4 pr-1.5 shadow-lg shadow-ink/10 backdrop-blur-md transition-colors duration-500 ${
            scrolled ? "bg-ink/90" : "bg-gradient-to-r from-graphite/90 via-graphite/80 to-stone/70"
          }`}
        >
          <a href="#top" className="shrink-0 font-display text-lg uppercase tracking-wider text-white">
            Vina<span className="text-mauve-tint">.</span>
          </a>

          <ul className="hidden items-center lg:flex">
            {nav.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative z-10 block rounded-full px-3 py-2 font-sans text-[13px] font-medium transition-colors xl:px-3.5 ${
                      isActive ? "text-ink" : "text-white/80 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-white shadow"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {t(item.label)}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5">
            <LangToggle />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={t(open ? ui.closeMenu : ui.menu)}
              className="grid size-9 place-items-center rounded-full bg-white text-ink lg:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl bg-ink/95 p-2 shadow-xl backdrop-blur-md lg:hidden"
            >
              <ul className="grid grid-cols-2 gap-1">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.03 * i }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className={`block rounded-2xl px-4 py-3 font-sans text-sm font-medium ${
                        active === item.id ? "bg-white text-ink" : "text-white/85 hover:bg-white/10"
                      }`}
                    >
                      {t(item.label)}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}

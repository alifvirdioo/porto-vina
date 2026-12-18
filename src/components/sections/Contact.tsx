"use client";

import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUp, Mail, Star } from "lucide-react";
import { contact, contactImage, profile } from "@/content/site";
import { ui } from "@/content/ui";
import { useT } from "@/i18n/LanguageProvider";
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";

/** Pulls its content slightly toward the pointer. */
function Magnetic({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div ref={ref} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset} className={className}>
      {children}
    </motion.div>
  );
}

/** Closing sign-off: "Thank You", a hand-written "Let's Connect", and the contact desk. */
export function Contact() {
  const t = useT();
  const thanks = t(ui.thankYou).toUpperCase();

  const channels = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: <Mail className="size-5" /> },
    { label: "LinkedIn", value: contact.linkedinHandle, href: contact.linkedinUrl, icon: <LinkedInIcon /> },
    { label: "Instagram", value: contact.instagramHandle, href: contact.instagramUrl, icon: <InstagramIcon /> },
    { label: "WhatsApp", value: contact.whatsappDisplay, href: contact.whatsappUrl, icon: <WhatsAppIcon /> },
  ];

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-paper pb-10 pt-28 md:pt-36">
      <Image
        src={contactImage.src}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-[0.12] grayscale"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-paper via-paper/70 to-paper" />

      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
        <p className="font-sans text-xs font-bold uppercase tracking-[0.3em] text-mauve">{t(ui.contactKicker)}</p>

        <h2 className="mt-4 font-title text-[15vw] leading-none text-mauve [text-shadow:4px_4px_0_rgba(18,18,18,0.12)] sm:text-8xl md:text-9xl">
          <span className="sr-only">{thanks}</span>
          <span aria-hidden="true" key={thanks}>
            {thanks.split("").map((ch, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
              >
                {ch === " " ? " " : ch}
              </motion.span>
            ))}
          </span>
        </h2>

        {/* Signature: revealed left-to-right like a pen stroke. */}
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }}>
          <motion.p
            variants={{ hidden: { clipPath: "inset(0 100% 0 0)" }, show: { clipPath: "inset(0 0% 0 0)" } }}
            transition={{ duration: 1.8, delay: 0.5, ease: [0.65, 0, 0.35, 1] }}
            className="-mt-2 font-script text-6xl leading-tight text-ink sm:text-7xl md:text-8xl"
          >
            {t(ui.letsConnect)}
          </motion.p>
        </motion.div>

        <div aria-hidden="true" className="mx-auto mt-6 flex max-w-md items-center gap-4">
          <span className="h-px flex-1 bg-ink/50" />
          {[0, 1, 2].map((i) => (
            <Star
              key={i}
              className={`animate-twinkle text-ink ${i === 1 ? "size-7" : "size-5"}`}
              strokeWidth={1.4}
              style={{ animationDelay: `${i * 0.4}s` }}
            />
          ))}
          <span className="h-px flex-1 bg-ink/50" />
        </div>

        <p className="mx-auto mt-8 max-w-xl font-serif text-base leading-relaxed text-graphite md:text-lg">{t(ui.contactBody)}</p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Magnetic>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-sans text-sm font-semibold text-white transition hover:bg-mauve"
            >
              <Mail className="size-4" aria-hidden="true" />
              {t(ui.emailMe)}
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink px-6 py-3.5 font-sans text-sm font-semibold text-ink transition hover:bg-ink hover:text-white"
            >
              <WhatsAppIcon className="size-4" />
              {t(ui.chatWa)}
            </a>
          </Magnetic>
        </div>

        <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c, i) => (
            <motion.li
              key={c.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
            >
              <Magnetic>
                <a
                  href={c.href}
                  target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-mist bg-white/90 p-4 text-left shadow-sm backdrop-blur transition hover:border-ink hover:shadow-lg"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-white transition group-hover:bg-mauve">
                    {c.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-sans text-sm font-bold text-ink">{c.label}</span>
                    <span className="block truncate font-sans text-xs text-stone">{c.value}</span>
                  </span>
                </a>
              </Magnetic>
            </motion.li>
          ))}
        </ul>
      </div>

      <footer className="mx-auto mt-24 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-ink/10 px-4 pt-6 font-sans text-xs text-stone sm:flex-row sm:px-6">
        <p>
          © {profile.years.split("–")[1]} {profile.name}, {profile.credential} · {t(ui.footer)}
        </p>
        <a href="#top" className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-mauve">
          {t(ui.backToTop)}
          <ArrowUp className="size-3.5" aria-hidden="true" />
        </a>
      </footer>
    </section>
  );
}

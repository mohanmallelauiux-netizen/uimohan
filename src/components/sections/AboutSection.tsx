"use client";

import { motion } from "framer-motion";
import { about, storySections } from "@/content/site";
import { SectionHeader } from "@/components/section/SectionHeader";
import { easeOutExpo } from "@/lib/motion";

const milestones = [
  { year: "2022", label: "Joined Digilabs LLP", detail: "UI Developer — production web & CMS." },
  { year: "Today", label: "Shipping at scale", detail: "Next.js, headless Drupal, measurable UX." },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-foreground/10 bg-background/40 py-28 backdrop-blur-[2px] sm:py-36"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-foreground/12 to-transparent" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          chapter={storySections.about.chapter}
          eyebrow={storySections.about.eyebrow}
          title={about.headline}
          subtitle={storySections.about.subtitle}
        />
        <div className="mt-16 grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="space-y-8 text-[1.05rem] leading-[1.75] text-foreground/68 sm:text-lg">
            {about.body.map((p) => (
              <motion.p
                key={p}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.75, ease: easeOutExpo }}
              >
                {p}
              </motion.p>
            ))}
          </div>
          <div className="relative rounded-[2rem] border border-foreground/10 bg-foreground/[0.02] p-8 shadow-[0_40px_100px_rgba(0,0,0,0.06)] backdrop-blur-sm dark:shadow-[0_40px_100px_rgba(0,0,0,0.35)] sm:p-10">
            <div className="absolute left-8 top-8 bottom-8 w-px bg-linear-to-b from-sky-400/45 via-foreground/12 to-violet-400/45 sm:left-10" />
            <ul className="space-y-10 pl-12 sm:pl-14">
              {milestones.map((m, i) => (
                <motion.li
                  key={m.year}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.65, delay: i * 0.1, ease: easeOutExpo }}
                  className="relative"
                >
                  <span className="absolute -left-[1.6rem] top-2 h-2.5 w-2.5 rounded-full border border-foreground/25 bg-background shadow-[0_0_0_8px_rgba(15,23,42,0.25)] dark:shadow-[0_0_0_8px_rgba(2,6,23,0.6)]" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-foreground/40">
                    {m.year}
                  </p>
                  <p className="mt-2 text-xl font-semibold tracking-[-0.02em]">{m.label}</p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/58">{m.detail}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

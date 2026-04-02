"use client";

import { motion } from "framer-motion";
import { experience, storySections } from "@/content/site";
import { SectionHeader } from "@/components/section/SectionHeader";
import { easeOutExpo } from "@/lib/motion";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative border-t border-foreground/10 bg-background/35 py-28 backdrop-blur-[1px] sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          chapter={storySections.experience.chapter}
          eyebrow={storySections.experience.eyebrow}
          title={storySections.experience.title}
          subtitle={storySections.experience.subtitle}
        />

        <div className="relative mt-20 max-w-3xl">
          <div className="absolute left-[13px] top-4 bottom-4 w-px bg-linear-to-b from-sky-400/50 via-foreground/12 to-violet-400/45" />
          <ul className="space-y-14">
            {experience.map((e, i) => (
              <motion.li
                key={e.company + e.role}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: easeOutExpo }}
                className="relative pl-12"
              >
                <span className="absolute left-0 top-2.5 h-3.5 w-3.5 rounded-full border border-foreground/22 bg-background shadow-[0_0_0_9px_rgba(15,23,42,0.2)] dark:shadow-[0_0_0_9px_rgba(2,6,23,0.65)]" />
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-[1.35rem] font-semibold tracking-[-0.02em] sm:text-2xl">{e.role}</h3>
                  <p className="text-sm font-medium tabular-nums text-foreground/45">{e.period}</p>
                </div>
                <p className="mt-1.5 text-sm font-medium text-foreground/72">{e.company}</p>
                <ul className="mt-5 space-y-3 text-[0.95rem] leading-relaxed text-foreground/62">
                  {e.points.map((pt) => (
                    <li key={pt} className="relative pl-5">
                      <span className="absolute left-0 top-[0.55rem] h-1 w-1 rounded-full bg-foreground/35" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

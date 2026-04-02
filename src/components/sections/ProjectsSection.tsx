"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { projects, storySections } from "@/content/site";
import { SectionHeader } from "@/components/section/SectionHeader";
import { easeOutExpo } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function ProjectsSection() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    const slides = gsap.utils.toArray<HTMLElement>(".project-slide");

    const ctx = gsap.context(() => {
      gsap.to(slides, {
        xPercent: -100 * (slides.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          pin: true,
          scrub: 1.15,
          start: "top top",
          end: () => "+=" + Math.max(0, track.scrollWidth - window.innerWidth),
          invalidateOnRefresh: true,
        },
      });
    }, root);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={rootRef}
      className="relative border-t border-foreground/10 bg-background/25"
    >
      <div className="mx-auto max-w-6xl px-6 pt-28 pb-12 sm:pt-36">
        <SectionHeader
          chapter={storySections.projects.chapter}
          eyebrow={storySections.projects.eyebrow}
          title={storySections.projects.title}
          subtitle={storySections.projects.subtitle}
        />
      </div>

      <div className="relative h-dvh w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex h-full w-max flex-nowrap will-change-transform"
        >
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="project-slide relative flex h-full w-screen shrink-0 items-stretch px-6"
            >
              <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 lg:flex-row lg:items-center">
                <motion.div
                  initial={{ opacity: 0.85 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: false, margin: "-20%" }}
                  transition={{ duration: 0.6, ease: easeOutExpo }}
                  className="relative flex-1 overflow-hidden rounded-[2rem] border border-foreground/10 bg-linear-to-br shadow-[0_50px_140px_rgba(0,0,0,0.14)] dark:shadow-[0_50px_140px_rgba(0,0,0,0.5)]"
                >
                  <div className={`absolute inset-0 bg-linear-to-br ${p.accent} opacity-[0.92]`} />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_80%_at_30%_20%,rgba(255,255,255,0.12),transparent_55%)]" />
                  <div className="relative aspect-16/10 w-full p-10 sm:p-14">
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-foreground/55">
                          Case {String(i + 1).padStart(2, "0")}
                        </p>
                        <h3 className="mt-5 text-3xl font-semibold tracking-[-0.02em] sm:text-[2.35rem] sm:leading-tight">
                          {p.title}
                        </h3>
                        <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-foreground/68">
                          {p.summary}
                        </p>
                      </div>
                      <div className="mt-12 flex flex-wrap gap-2">
                        {p.highlights.map((h) => (
                          <span
                            key={h}
                            className="rounded-full border border-foreground/12 bg-background/35 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-foreground/85 backdrop-blur-md"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
                <div className="flex w-full max-w-md flex-col justify-center gap-5 lg:pl-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-foreground/45">
                    Stack
                  </p>
                  <p className="text-xl font-semibold tracking-tight">{p.stack}</p>
                  <p className="text-[0.95rem] leading-relaxed text-foreground/62">
                    Scroll-driven reveal—typography, depth, and motion tuned for real-world performance budgets.
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

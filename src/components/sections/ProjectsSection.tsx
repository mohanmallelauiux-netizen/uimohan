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
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return;

    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          pin: true,
          scrub: 1.15,
          start: "top top",
          end: () => "+=" + Math.max(0, track.scrollWidth - window.innerWidth),
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    }, pin);

    const refresh = () => ScrollTrigger.refresh();
    requestAnimationFrame(refresh);
    window.addEventListener("resize", refresh);

    return () => {
      window.removeEventListener("resize", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <section id="projects" className="relative border-t border-foreground/10 bg-background/25">
      <div className="mx-auto max-w-6xl px-6 pt-28 pb-12 sm:pt-36">
        <SectionHeader
          chapter={storySections.projects.chapter}
          eyebrow={storySections.projects.eyebrow}
          title={storySections.projects.title}
          subtitle={storySections.projects.subtitle}
        />
      </div>

      {/* Pin only the carousel — header stays above and scrolls away normally */}
      <div
        ref={pinRef}
        className="relative h-[100dvh] min-h-[560px] w-full overflow-hidden bg-background/20"
      >
        <div
          ref={trackRef}
          className="flex h-full w-max flex-nowrap will-change-transform"
        >
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="project-slide flex h-full w-screen min-w-[100vw] max-w-[100vw] shrink-0 items-center justify-center px-4 sm:px-6"
            >
              <div className="mx-auto flex h-full w-full max-w-6xl flex-col justify-center gap-10 py-8 lg:flex-row lg:items-center lg:gap-14 lg:py-12">
                <motion.div
                  initial={{ opacity: 0.9 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{ duration: 0.5, ease: easeOutExpo }}
                  className="relative min-h-0 flex-1 overflow-hidden rounded-[2rem] border border-foreground/10 bg-linear-to-br shadow-[0_50px_140px_rgba(0,0,0,0.14)] dark:shadow-[0_50px_140px_rgba(0,0,0,0.5)]"
                >
                  <div className={`absolute inset-0 bg-linear-to-br ${p.accent} opacity-[0.92]`} />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_80%_at_30%_20%,rgba(255,255,255,0.12),transparent_55%)]" />
                  <div className="relative flex min-h-[280px] flex-col justify-between p-8 sm:min-h-[320px] sm:p-12 lg:aspect-auto lg:min-h-[360px]">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-foreground/55">
                        Case {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-4 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl lg:text-[2.1rem] lg:leading-tight">
                        {p.title}
                      </h3>
                      <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-foreground/68">
                        {p.summary}
                      </p>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-2 lg:mt-10">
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
                </motion.div>
                <div className="flex w-full shrink-0 flex-col justify-center gap-4 lg:max-w-md lg:pl-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-foreground/45">
                    Stack
                  </p>
                  <p className="text-xl font-semibold tracking-tight">{p.stack}</p>
                  <p className="text-[0.95rem] leading-relaxed text-foreground/62">
                    Horizontal scroll through each case — full viewport per project.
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

"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { site } from "@/content/site";
import { shouldUseSplineHero } from "@/lib/hero-config";
import { easeOutExpo, staggerContainer, staggerItem } from "@/lib/motion";

const HeroScene = dynamic(
  () => import("./HeroScene").then((m) => m.HeroScene),
  { ssr: false, loading: () => <HeroCanvasFallback /> },
);

const HeroSpline = dynamic(
  () => import("./HeroSpline").then((m) => m.HeroSpline),
  { ssr: false, loading: () => <HeroCanvasFallback /> },
);

function HeroCanvasFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-sky-500/12 via-transparent to-violet-500/10">
      <motion.div
        className="h-44 w-44 rounded-4xl bg-white/5 backdrop-blur-xl"
        animate={{ opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const y = useSpring(rawY, { stiffness: 64, damping: 28, mass: 0.4 });

  const rawScale = useTransform(scrollYProgress, [0, 0.85], [1, 0.94]);
  const scale = useSpring(rawScale, { stiffness: 70, damping: 30, mass: 0.35 });

  const canvasOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0.35]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-dvh flex-col justify-end overflow-hidden"
    >
      {/* Atmospheric stack */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_-15%,rgba(56,189,248,0.2),transparent_58%)] dark:bg-[radial-gradient(ellipse_90%_70%_at_50%_-15%,rgba(56,189,248,0.12),transparent_58%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_120%,rgba(167,139,250,0.08),transparent_45%)]" />

      <motion.div
        style={{ opacity: canvasOpacity, scale, y }}
        className="absolute inset-0 h-[min(78vh,720px)] w-full origin-top"
      >
        {shouldUseSplineHero() ? <HeroSpline /> : <HeroScene />}
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent" />
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.12)] dark:shadow-[inset_0_0_160px_rgba(0,0,0,0.45)]" />
      </motion.div>

      {/* Cinematic vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_60%_at_50%_50%,transparent_40%,var(--background)_100%)] opacity-90"
      />

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pb-24 pt-32 sm:pb-32 sm:pt-36"
      >
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="flex max-w-4xl flex-col gap-8"
        >
          <motion.p
            variants={staggerItem}
            className="text-[11px] font-medium uppercase tracking-[0.42em] text-foreground/50"
          >
            {site.role}
          </motion.p>
          <motion.h1
            variants={staggerItem}
            className="text-balance text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-6xl md:text-[4.25rem] md:leading-[1.05]"
          >
            {site.tagline}
          </motion.h1>
          <motion.p
            variants={staggerItem}
            className="max-w-lg text-lg font-medium leading-snug tracking-tight text-foreground/75 sm:text-xl"
          >
            {site.storyHook}
          </motion.p>
          <motion.p
            variants={staggerItem}
            className="max-w-xl text-pretty text-base leading-relaxed text-foreground/58 sm:text-[1.05rem] sm:leading-relaxed"
          >
            {site.description}
          </motion.p>
          <motion.div variants={staggerItem} className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex h-[3.25rem] min-w-[10.5rem] items-center justify-center rounded-full bg-foreground px-10 text-[0.9375rem] font-medium text-background transition duration-300 hover:opacity-[0.92] active:scale-[0.98]"
            >
              View work
            </a>
            <a
              href="#contact"
              className="inline-flex h-[3.25rem] min-w-[10.5rem] items-center justify-center rounded-full border border-foreground/12 bg-foreground/[0.03] px-10 text-[0.9375rem] font-medium text-foreground backdrop-blur-md transition duration-300 hover:border-foreground/28 hover:bg-foreground/[0.06] active:scale-[0.98]"
            >
              Let&apos;s talk
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 0.8, ease: easeOutExpo }}
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.5em] text-foreground/35">
          Scroll
        </span>
        <div className="h-12 w-px bg-linear-to-b from-transparent via-foreground/35 to-transparent" />
      </motion.div>
    </section>
  );
}

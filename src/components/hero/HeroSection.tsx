"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { site } from "@/content/site";
import { SplineErrorBoundary } from "@/components/ui/SplineErrorBoundary";
import { shouldUseHeroSplineChips } from "@/lib/hero-config";
import { easeOutExpo, staggerContainer, staggerItem } from "@/lib/motion";

const HeroSplineChips = dynamic(
  () => import("./HeroSplineChips").then((m) => m.HeroSplineChips),
  { ssr: false, loading: () => <HeroChipsLoading /> },
);

const HeroChipsFallback = dynamic(
  () => import("./HeroChipsFallback").then((m) => m.HeroChipsFallback),
  { ssr: false },
);

function HeroChipsLoading() {
  return (
    <div className="flex min-h-[280px] w-full items-center justify-center rounded-[2rem] border border-foreground/10 bg-foreground/[0.02] lg:min-h-[min(520px,52vh)]">
      <div className="h-32 w-32 animate-pulse rounded-4xl bg-foreground/10" />
    </div>
  );
}

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const y = useSpring(rawY, { stiffness: 64, damping: 28, mass: 0.4 });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const chipsParallax = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const chipsScale = useSpring(useTransform(scrollYProgress, [0, 0.6], [1, 0.97]), {
    stiffness: 80,
    damping: 30,
  });

  return (
    <section
      ref={ref}
      className="relative flex min-h-dvh flex-col justify-center overflow-hidden pt-24 pb-16 sm:pt-28 lg:min-h-dvh lg:py-0"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_20%_-10%,rgba(56,189,248,0.16),transparent_55%)] dark:bg-[radial-gradient(ellipse_90%_70%_at_20%_-10%,rgba(56,189,248,0.1),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_100%_100%,rgba(167,139,250,0.09),transparent_50%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-8">
        <motion.div
          style={{ opacity: contentOpacity, y }}
          className="flex flex-col gap-8 lg:col-span-6 xl:col-span-7"
        >
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="flex flex-col gap-8"
          >
            <motion.p
              variants={staggerItem}
              className="text-[11px] font-medium uppercase tracking-[0.42em] text-foreground/50"
            >
              {site.role}
            </motion.p>
            <motion.h1
              variants={staggerItem}
              className="text-balance text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl md:text-[3.5rem] md:leading-[1.08] lg:text-[3.75rem]"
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
                className="inline-flex h-13 min-w-42 items-center justify-center rounded-full bg-foreground px-10 text-[0.9375rem] font-medium text-background transition duration-300 hover:opacity-[0.92] active:scale-[0.98]"
              >
                View work
              </a>
              <a
                href="#contact"
                className="inline-flex h-13 min-w-42 items-center justify-center rounded-full border border-foreground/12 bg-foreground/3 px-10 text-[0.9375rem] font-medium text-foreground backdrop-blur-md transition duration-300 hover:border-foreground/28 hover:bg-foreground/6 active:scale-[0.98]"
              >
                Let&apos;s talk
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: chipsParallax, scale: chipsScale }}
          className="relative lg:col-span-6 xl:col-span-5"
        >
          {shouldUseHeroSplineChips() ? (
            <SplineErrorBoundary fallback={<HeroChipsFallback />}>
              <HeroSplineChips />
            </SplineErrorBoundary>
          ) : (
            <HeroChipsFallback />
          )}
        </motion.div>
      </div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8, ease: easeOutExpo }}
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.5em] text-foreground/35">
          Scroll
        </span>
        <div className="h-12 w-px bg-linear-to-b from-transparent via-foreground/35 to-transparent" />
      </motion.div>
    </section>
  );
}

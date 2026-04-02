"use client";

import { motion } from "framer-motion";

/** Placeholder when no Spline URL — soft rotational “chips” */
export function HeroChipsFallback() {
  return (
    <div className="relative flex h-full min-h-[280px] w-full items-center justify-center overflow-hidden rounded-[2rem] border border-foreground/10 bg-linear-to-br from-sky-500/10 via-foreground/[0.03] to-violet-500/10 lg:min-h-[min(520px,52vh)]">
      <motion.div
        className="relative h-48 w-48 sm:h-56 sm:w-56"
        style={{ perspective: 1000 }}
        animate={{ rotateY: [0, 360] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-3xl border border-foreground/15 bg-background/40 backdrop-blur-md"
            style={{
              transform: `rotateY(${i * 90}deg) translateZ(64px)`,
              opacity: 0.35 + i * 0.12,
            }}
          />
        ))}
      </motion.div>
      <p className="absolute bottom-6 left-0 right-0 px-4 text-center text-[11px] text-foreground/40">
        Add{" "}
        <code className="rounded bg-foreground/10 px-1.5 py-0.5 text-[10px]">NEXT_PUBLIC_SPLINE_HERO_CHIPS_URL</code>{" "}
        for your rotating chips scene
      </p>
    </div>
  );
}

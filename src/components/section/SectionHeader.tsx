"use client";

import { motion } from "framer-motion";
import { easeOutExpo } from "@/lib/motion";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  chapter?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({
  chapter,
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        align === "center" && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-center gap-4",
          align === "center" && "justify-center",
        )}
      >
        {chapter && (
          <motion.span
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="inline-flex h-9 min-w-[2.75rem] items-center justify-center rounded-full border border-foreground/10 bg-foreground/[0.04] px-3 text-[11px] font-semibold tabular-nums tracking-widest text-foreground/55"
          >
            {chapter}
          </motion.span>
        )}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: easeOutExpo }}
          className="text-[11px] font-medium uppercase tracking-[0.42em] text-foreground/45"
        >
          {eyebrow}
        </motion.p>
      </div>
      <motion.h2
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.75, delay: 0.04, ease: easeOutExpo }}
        className={cn(
          "mt-6 text-balance text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl md:text-[2.75rem] md:leading-[1.08]",
          align === "center" && "mx-auto",
        )}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.65, delay: 0.1, ease: easeOutExpo }}
          className={cn(
            "mt-5 max-w-2xl text-pretty text-base leading-relaxed text-foreground/60 sm:text-lg",
            align === "center" && "mx-auto",
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

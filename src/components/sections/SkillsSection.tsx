"use client";

import dynamic from "next/dynamic";
import { motion, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { skills, storySections } from "@/content/site";
import { SectionHeader } from "@/components/section/SectionHeader";
import { shouldShowSkillsSpline } from "@/lib/hero-config";
import { cn } from "@/lib/utils";

const SkillsSplineLazy = dynamic(
  () => import("@/components/skills/SkillsSpline").then((m) => m.SkillsSpline),
  {
    ssr: false,
    loading: () => (
      <div className="mt-14 h-[min(420px,55vh)] min-h-[300px] animate-pulse rounded-[2rem] bg-foreground/5" />
    ),
  },
);

function SkillTile({
  name,
  category,
  index,
}: {
  name: string;
  category: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useSpring(50, { stiffness: 120, damping: 20, mass: 0.4 });
  const my = useSpring(50, { stiffness: 120, damping: 20, mass: 0.4 });
  const rx = useSpring(0, { stiffness: 160, damping: 22, mass: 0.35 });
  const ry = useSpring(0, { stiffness: 160, damping: 22, mass: 0.35 });

  const bg = useTransform([mx, my], ([x, y]) =>
    typeof x === "number" && typeof y === "number"
      ? `radial-gradient(520px circle at ${x}% ${y}%, rgba(56,189,248,0.14), transparent 45%)`
      : "transparent",
  );

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    mx.set(px);
    my.set(py);
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(nx * 10);
    rx.set(-ny * 8);
  };

  const onLeave = () => {
    mx.set(50);
    my.set(50);
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.03 }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group relative aspect-[4/3] rounded-3xl border border-foreground/10 bg-foreground/[0.03] p-5 shadow-[0_24px_90px_rgba(0,0,0,0.09)] backdrop-blur-md transition duration-500 dark:shadow-[0_24px_90px_rgba(0,0,0,0.4)]"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition group-hover:opacity-100"
        style={{ background: bg }}
      />
      <p className="text-[11px] font-medium uppercase tracking-wider text-foreground/45">
        {category}
      </p>
      <p className="mt-3 text-lg font-semibold tracking-tight">{name}</p>
      <div className="pointer-events-none absolute inset-x-5 bottom-5 h-px bg-linear-to-r from-transparent via-foreground/15 to-transparent" />
    </motion.div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="relative border-t border-foreground/10 py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_100%,rgba(167,139,250,0.1),transparent_62%)]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeader
          chapter={storySections.skills.chapter}
          eyebrow={storySections.skills.eyebrow}
          title={storySections.skills.title}
          subtitle={storySections.skills.subtitle}
        />

        {shouldShowSkillsSpline() && (
          <>
            <SkillsSplineLazy />
            <p className="mt-4 text-center text-[11px] text-foreground/40">
              Interactive 3D tech stack — build logos & devices in Spline, then paste the scene URL.
            </p>
          </>
        )}

        <div
          className={cn(
            "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
            shouldShowSkillsSpline() ? "mt-14" : "mt-16",
            "[perspective:1200px]",
          )}
        >
          {skills.map((s, i) => (
            <SkillTile key={s.name} name={s.name} category={s.category} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

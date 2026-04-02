"use client";

import Spline from "@splinetool/react-spline";
import type { Application } from "@splinetool/runtime";
import { getHeroChipsSceneUrl } from "@/lib/hero-config";

type HeroSplineChipsProps = {
  onLoaded?: () => void;
  className?: string;
};

export function HeroSplineChips({ onLoaded, className }: HeroSplineChipsProps) {
  const scene = getHeroChipsSceneUrl();
  if (!scene) return null;

  return (
    <div
      className={`relative h-full min-h-[280px] w-full overflow-hidden rounded-[2rem] border border-foreground/10 bg-foreground/[0.02] shadow-[0_40px_120px_rgba(0,0,0,0.12)] dark:shadow-[0_40px_120px_rgba(0,0,0,0.45)] lg:min-h-[min(520px,52vh)] ${className ?? ""}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_70%_40%,rgba(56,189,248,0.08),transparent_65%)]" />
      <Spline
        scene={scene}
        className="h-full w-full min-h-[260px] [&_canvas]:h-full [&_canvas]:w-full [&_canvas]:object-contain lg:[&_canvas]:object-cover"
        style={{ width: "100%", height: "100%" }}
        onLoad={(_app: Application) => {
          onLoaded?.();
        }}
      />
    </div>
  );
}

"use client";

import Spline from "@splinetool/react-spline";
import type { Application } from "@splinetool/runtime";
import { getSkillsSplineSceneUrl } from "@/lib/hero-config";

export function SkillsSpline() {
  const scene = getSkillsSplineSceneUrl();
  if (!scene) return null;

  return (
    <div className="relative mt-12 overflow-hidden rounded-[2rem] border border-foreground/10 bg-foreground/[0.02] shadow-[0_32px_100px_rgba(0,0,0,0.1)] dark:shadow-[0_32px_100px_rgba(0,0,0,0.4)] sm:mt-14">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_30%,rgba(167,139,250,0.12),transparent_60%)]" />
      <div className="relative h-[min(420px,55vh)] w-full min-h-[300px] sm:h-[min(460px,50vh)]">
        <Spline
          scene={scene}
          className="h-full w-full [&_canvas]:h-full [&_canvas]:w-full [&_canvas]:object-contain"
          style={{ width: "100%", height: "100%" }}
          onLoad={(_app: Application) => {
            void _app;
          }}
        />
      </div>
    </div>
  );
}

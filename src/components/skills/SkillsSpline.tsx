"use client";

import Spline from "@splinetool/react-spline";
import type { Application } from "@splinetool/runtime";
import { SplineErrorBoundary } from "@/components/ui/SplineErrorBoundary";
import { getSkillsSplineSceneUrl } from "@/lib/hero-config";

function SkillsSplineFallback() {
  return (
    <div className="mt-12 flex min-h-[200px] items-center justify-center rounded-[2rem] border border-dashed border-foreground/15 bg-foreground/[0.02] p-8 text-center text-sm text-foreground/50 sm:mt-14">
      3D preview couldn&apos;t load. Check <code className="text-xs">NEXT_PUBLIC_SPLINE_SKILLS_URL</code> in Spline → Export → Web.
    </div>
  );
}

export function SkillsSpline() {
  const scene = getSkillsSplineSceneUrl();
  if (!scene) return null;

  return (
    <SplineErrorBoundary fallback={<SkillsSplineFallback />}>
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
    </SplineErrorBoundary>
  );
}

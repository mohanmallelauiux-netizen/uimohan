"use client";

import Spline from "@splinetool/react-spline";
import type { Application } from "@splinetool/runtime";
import { getHeroChipsSceneUrl } from "@/lib/hero-config";

/** Legacy full-bleed Spline — prefer `HeroSplineChips` in split hero layout */
export function HeroSpline({ onLoaded }: { onLoaded?: () => void }) {
  const scene = getHeroChipsSceneUrl();
  if (!scene) return null;

  return (
    <div className="absolute inset-0 h-full w-full overflow-hidden">
      <Spline
        scene={scene}
        className="h-full w-full [&_canvas]:h-full [&_canvas]:w-full [&_canvas]:object-cover"
        style={{ width: "100%", height: "100%" }}
        onLoad={(_app: Application) => {
          onLoaded?.();
        }}
      />
    </div>
  );
}

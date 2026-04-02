"use client";

import Spline from "@splinetool/react-spline";
import type { Application } from "@splinetool/runtime";
import { getSplineSceneUrl } from "@/lib/hero-config";

type HeroSplineProps = {
  onLoaded?: () => void;
};

export function HeroSpline({ onLoaded }: HeroSplineProps) {
  const scene = getSplineSceneUrl();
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

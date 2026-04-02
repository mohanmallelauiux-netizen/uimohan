/**
 * Hero 3D backend:
 * - `three` — local React Three Fiber scene (default)
 * - `spline` — Spline scene via @splinetool/react-spline (requires NEXT_PUBLIC_SPLINE_SCENE_URL)
 */
export type Hero3DMode = "three" | "spline";

function envMode(): Hero3DMode {
  const v = process.env.NEXT_PUBLIC_HERO_3D;
  return v === "spline" ? "spline" : "three";
}

export function getSplineSceneUrl(): string {
  return process.env.NEXT_PUBLIC_SPLINE_SCENE_URL?.trim() ?? "";
}

export function shouldUseSplineHero(): boolean {
  return envMode() === "spline" && getSplineSceneUrl().length > 0;
}

/**
 * Spline scenes (Export → Web → copy `.splinecode` URL)
 * - Hero: rotational chips on the right (`NEXT_PUBLIC_SPLINE_HERO_CHIPS_URL` or legacy `NEXT_PUBLIC_SPLINE_SCENE_URL`)
 * - Skills: tech stack 3D (`NEXT_PUBLIC_SPLINE_SKILLS_URL`)
 *
 * Viewer links like `https://my.spline.design/{slug}/` are normalized to
 * `https://prod.spline.design/{slug}/scene.splinecode` for @splinetool/react-spline.
 */
export type Hero3DMode = "three" | "spline";

function envMode(): Hero3DMode {
  const v = process.env.NEXT_PUBLIC_HERO_3D;
  return v === "three" ? "three" : "spline";
}

/** Maps my.spline.design share URLs to prod scene URLs; passes through real `.splinecode` URLs. */
export function normalizeSplineSceneUrl(raw: string): string {
  const u = raw.trim();
  if (!u) return "";
  if (u.includes(".splinecode") || u.includes("prod.spline.design")) return u;
  const m = u.match(/my\.spline\.design\/([^/?#]+)/i);
  if (m?.[1]) {
    return `https://prod.spline.design/${m[1]}/scene.splinecode`;
  }
  return u;
}

/** Primary: dedicated hero chips scene. Fallback: legacy SPLINE_SCENE_URL */
export function getHeroChipsSceneUrl(): string {
  const a = process.env.NEXT_PUBLIC_SPLINE_HERO_CHIPS_URL?.trim();
  const b = process.env.NEXT_PUBLIC_SPLINE_SCENE_URL?.trim();
  const raw = (a && a.length > 0 ? a : b) ?? "";
  return normalizeSplineSceneUrl(raw);
}

export function getSkillsSplineSceneUrl(): string {
  return normalizeSplineSceneUrl(process.env.NEXT_PUBLIC_SPLINE_SKILLS_URL?.trim() ?? "");
}

/** Spline chips when a scene URL is set (`three` mode forces CSS fallback only). */
export function shouldUseHeroSplineChips(): boolean {
  if (envMode() === "three") return false;
  return getHeroChipsSceneUrl().length > 0;
}

/** @deprecated use shouldUseHeroSplineChips */
export function shouldUseSplineHero(): boolean {
  return shouldUseHeroSplineChips();
}

export function shouldShowSkillsSpline(): boolean {
  return getSkillsSplineSceneUrl().length > 0;
}

/*
 * Motion helpers (Proposed, step 5). Motion is off when the system asks for
 * reduced motion or when the user turns on the site "Reduce motion" toggle
 * (data-motion="reduce" on <html>, Nitor pattern).
 */

export const MOTION_STORAGE_KEY = "nh-motion";

export function motionReduced(): boolean {
  if (typeof window === "undefined") return true;
  return (
    document.documentElement.dataset.motion === "reduce" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Runs before first paint (inline in <head>) so a stored choice applies
 * without a flash. The stored value is a user-requested preference, not
 * tracking, so it needs no consent [Verify with legal].
 */
export const motionInitScript = `try{if(localStorage.getItem("${MOTION_STORAGE_KEY}")==="reduce"){document.documentElement.dataset.motion="reduce"}}catch(e){}`;

// packages/core/src/breathCounter.js - the breathing counter's arithmetic, in one place.
//
// Two screens count breaths: the counter inside the sick-child check (apps/pwa-sandbox/ui-core.js)
// and the counter-only slice testers open (apps/rr-slice/). Both import this file, so the length
// of the count and the sum that turns taps into breaths per minute cannot drift between them.
// It holds no clinical threshold: what a rate means for a child of a given age is the guideline
// pack's (ari.fastBreathing) and the compiled rules', and the "too few taps" floor is the pack's
// ari.respiratoryRate.minPlausibleBpm, read by the caller.
//
// Plain browser JavaScript with named `export function|const` only, so the standalone build
// (tools/build-pwa.mjs) and the slice bundler (tools/build-ors-slice.mjs) can both inline it.

// The count window. The caregiver instructions say "one minute" in words (tx.rr.howto.time), and
// test/rr-slice.test.mjs fails if this changes without that sentence changing with it.
// REVIEW: a measurement duration, not a threshold. It lives here rather than in the guideline pack
// because the button text "Start 60-second count" carries the number too; moving both is listed in
// docs/clinical/REVIEW_REQUIRED.md.
export const RR_COUNT_WINDOW_SECONDS = 60;

// The window to use. `override` is the test hook window.__MAMMA_RR_TIMER_SECONDS: a positive
// number shortens the count so a test does not wait a minute; anything else means the real window.
export function countWindowSeconds(override) {
  const seconds = Number(override);
  return override != null && isFinite(seconds) && seconds > 0 ? seconds : RR_COUNT_WINDOW_SECONDS;
}

// Breaths per minute from the taps counted over `windowSeconds`, rounded to a whole breath.
// A broken window returns NaN rather than a number, so the caller shows a failed count instead of
// a reading; it never returns 0 for "unknown".
export function breathsPerMinute(taps, windowSeconds) {
  const n = Number(taps);
  const w = Number(windowSeconds);
  if (!isFinite(n) || n < 0 || !isFinite(w) || w <= 0) return NaN;
  return Math.round((n * 60) / w);
}

// How much of the bar is left, 0 to 100, for the progress strip.
export function percentLeft(secondsLeft, windowSeconds) {
  const left = Math.max(0, Math.round(Number(secondsLeft) || 0));
  const w = Number(windowSeconds);
  return w > 0 ? Math.max(0, Math.min(100, (left / w) * 100)) : 0;
}

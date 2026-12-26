/**
 * When set to true, the next pathname-change scroll-to-top is suppressed.
 * Used by hash-based nav links that scroll to a specific section after
 * cross-route navigation (e.g. /learn → /#about).
 */
let suppressNextScrollReset = false

export function suppressScrollReset() {
  suppressNextScrollReset = true
}

export function consumeScrollResetSuppression() {
  if (!suppressNextScrollReset) return false
  suppressNextScrollReset = false
  return true
}

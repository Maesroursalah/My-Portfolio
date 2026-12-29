import type { SyntheticEvent } from "react"

/**
 * Marks a failed image so it stays cleanly framed in the light sage-mint UI,
 * and detaches itself so a failing fallback cannot loop.
 */
export function onImageError(event: SyntheticEvent<HTMLImageElement>) {
  const img = event.currentTarget
  if (img.dataset.failed === "1") return
  img.dataset.failed = "1"
  img.removeAttribute("srcset")
  img.style.background =
    "repeating-linear-gradient(45deg,#EDF6F5 0 10px,#F7FAF9 10px 20px)"
  img.style.outline = "1px solid #DCE7E5"
  if (typeof (import.meta as { env?: { DEV?: boolean } }).env?.DEV !== 'undefined' && (import.meta as { env?: { DEV?: boolean } }).env?.DEV) {
    console.warn("[img] failed to load:", img.currentSrc || img.src)
  }
}

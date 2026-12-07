import { site } from "@/lib/site"

/** Images uploaded to Convex file storage (allowed in next.config.ts). */
export function isConvexFile(src: string) {
  try {
    return new URL(src).hostname.endsWith(".convex.cloud")
  } catch {
    return false
  }
}

/**
 * Public URL for a Convex-stored image that goes through our own image
 * optimizer, so feed readers, crawlers and the OG renderer get a resized copy
 * from Vercel's cache instead of downloading the full original from Convex
 * (billed as Convex file egress) on every request. Other URLs pass through.
 * `width` must be one of the optimizer's sizes (1200 is a default deviceSize).
 */
export function cachedImageUrl(src: string, width = 1200) {
  if (!isConvexFile(src)) return src
  return `${site.url}/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`
}

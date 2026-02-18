import { useEffect, useState } from "react"
import { preloadAssets, type PreloadProgress } from "@/lib/asset-preloader"

/**
 * Hook to preload assets with progress tracking
 * @param enabled - Whether to start preloading immediately
 * @returns Progress object with loaded, total, and percentage
 */
export function useAssetPreloader(enabled: boolean = true) {
  const [progress, setProgress] = useState<PreloadProgress>({ loaded: 0, total: 0, percentage: 0 })
  const [isComplete, setIsComplete] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (!enabled) return

    preloadAssets(setProgress)
      .then(() => {
        setIsComplete(true)
      })
      .catch((err) => {
        setError(err)
        // Still mark as complete even on error
        setIsComplete(true)
      })
  }, [enabled])

  return { progress, isComplete, error }
}

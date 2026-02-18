/**
 * Preloads all images and sounds into browser cache
 */

export interface PreloadProgress {
  loaded: number
  total: number
  percentage: number
}

const PHOTOS = [
  "/Photos/photo-001.jpg",
  "/Photos/photo-002.jpg",
  "/Photos/photo-003.jpg",
  "/Photos/photo-004.jpg",
  "/Photos/photo-005.jpg",
  "/Photos/photo-006.jpg",
  "/Photos/photo-007.jpg",
  "/Photos/photo-008.jpg",
  "/Photos/photo-009.jpg",
  "/Photos/photo-010.jpg",
  "/Photos/photo-011.jpg",
  "/Photos/photo-012.jpg",
  "/Photos/photo-013.jpg",
  "/Photos/photo-014.jpg",
]

const SOUNDS = ["/Sounds/mac_startup.mp3", "/Sounds/eject_disk.mp3", "/Sounds/empty_trash.mp3"]

export const preloadAssets = async (onProgress?: (progress: PreloadProgress) => void): Promise<void> => {
  const allAssets = [...PHOTOS, ...SOUNDS]
  let loaded = 0

  const updateProgress = () => {
    loaded++
    onProgress?.({
      loaded,
      total: allAssets.length,
      percentage: Math.round((loaded / allAssets.length) * 100),
    })
  }

  // Preload images
  const imagePromises = PHOTOS.map(
    (src) =>
      new Promise<void>((resolve) => {
        const img = new Image()
        img.onload = () => {
          updateProgress()
          resolve()
        }
        img.onerror = () => {
          updateProgress()
          resolve() // Resolve even on error to continue preloading
        }
        img.src = src
      }),
  )

  // Preload sounds
  const soundPromises = SOUNDS.map(
    (src) =>
      new Promise<void>((resolve) => {
        const audio = new Audio()
        audio.oncanplaythrough = () => {
          updateProgress()
          resolve()
        }
        audio.onerror = () => {
          updateProgress()
          resolve() // Resolve even on error to continue preloading
        }
        audio.src = src
      }),
  )

  await Promise.all([...imagePromises, ...soundPromises])
}

export const getAllAssets = () => ({
  photos: PHOTOS,
  sounds: SOUNDS,
})

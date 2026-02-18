"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { preloadAssets, type PreloadProgress } from "@/lib/asset-preloader"

export function BootScreen({ onBootComplete, skipPowerButton = false }: { onBootComplete: () => void; skipPowerButton?: boolean }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPowerOn, setIsPowerOn] = useState(skipPowerButton ? true : false)
  const [showHappyMac, setShowHappyMac] = useState(false)
  const [showProgressBar, setShowProgressBar] = useState(false)
  const [preloadProgress, setPreloadProgress] = useState<PreloadProgress>({ loaded: 0, total: 0, percentage: 0 })
  // Auto-start boot sequence on restart (skip power button)
  useEffect(() => {
    if (skipPowerButton) {
      setIsPowerOn(true)
    }
  }, [skipPowerButton])
  useEffect(() => {
    if (!isPowerOn) {
      // Reset states when powered off
      setShowHappyMac(false)
      setShowProgressBar(false)
      setPreloadProgress({ loaded: 0, total: 0, percentage: 0 })
      return
    }

    // Start preloading assets immediately
    preloadAssets(setPreloadProgress).catch(() => {
      // Continue boot even if preloading fails
    })

    // Create audio element
    audioRef.current = new Audio("/Sounds/mac_startup.mp3")
    audioRef.current.volume = 0.5

    // Show happy mac after initial delay
    const macTimer = setTimeout(() => setShowHappyMac(true), 500)
    
    // Play sound after happy mac appears
    const soundTimer = setTimeout(() => {
      audioRef.current?.play().catch(() => {
        // Audio autoplay blocked - that's okay
      })
    }, 500)
    
    // Show progress bar after happy mac
    const progressTimer = setTimeout(() => setShowProgressBar(true), 1500)

    // Call onBootComplete after boot sequence is done
    const bootCompleteTimer = setTimeout(() => onBootComplete(), 3500)

    return () => {
      clearTimeout(macTimer)
      clearTimeout(soundTimer)
      clearTimeout(progressTimer)
      clearTimeout(bootCompleteTimer)
      audioRef.current?.pause()
    }
  }, [isPowerOn, onBootComplete])

  return (
    <div className="fixed inset-0 bg-[#4a4a4a] flex flex-col items-center justify-center z-[100]">
      {!isPowerOn ? (
        // Power button screen
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center gap-8">
            <button
              onClick={() => setIsPowerOn(true)}
              className="w-32 h-32 md:w-40 md:h-40 bg-gray-400 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity active:scale-95 cursor-pointer"
            >
            <svg width="80" height="80" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Power icon */}
              <circle cx="20" cy="22" r="12" stroke="#ff0000" strokeWidth="2" fill="none" />
              <line x1="20" y1="4" x2="20" y2="18" stroke="#ff0000" strokeWidth="2" strokeLinecap="round" />
            </svg>
            </button>
          <p className="text-[#f0f0f0] text-sm md:text-base font-mono">Click to power on</p>
        </motion.div>
      ) : (
        // Boot sequence
        <>
          {/* Happy Mac icon */}
          {showHappyMac && (
            <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} className="mb-8">
              <div className="w-24 h-28 md:w-32 md:h-36 bg-[#f0f0f0] border-4 border-[#1a1a1a] flex flex-col items-center justify-center relative">
                {/* Screen */}
                <div className="w-16 h-12 md:w-20 md:h-14 bg-[#1a1a1a] mb-2 flex items-center justify-center">
                  {/* Happy face */}
                  <div className="text-[#f0f0f0] text-2xl md:text-3xl font-mono">:)</div>
                </div>
                {/* Floppy slot */}
                <div className="w-10 h-1 md:w-12 md:h-1.5 bg-[#1a1a1a]" />
              </div>
            </motion.div>
          )}

          {/* Progress bar */}
          {showProgressBar && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-48 md:w-64">
              <div className="h-4 md:h-5 bg-[#2a2a2a] border-2 border-[#1a1a1a] overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#666666] to-[#888888]"
                  initial={{ width: "0%" }}
                  animate={{ width: `${Math.max(preloadProgress.percentage, 5)}%` }}
                  transition={{ duration: 1.8, ease: "linear" }}
                />
              </div>
              <p className="text-[#f0f0f0] text-[10px] md:text-xs text-center mt-2 font-mono">
                {preloadProgress.total > 0 ? `Loading... ${preloadProgress.percentage}%` : "Starting up..."}
              </p>
            </motion.div>
          )}
        </>
      )}
    </div>
  )
}

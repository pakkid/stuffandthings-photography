"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface ShutdownScreenProps {
  onRestart: () => void
}

export function ShutdownScreen({ onRestart }: ShutdownScreenProps) {
  const [phase, setPhase] = useState<"shrinking" | "off" | "restart">("shrinking")

  useEffect(() => {
    // CRT shrink animation
    const offTimer = setTimeout(() => setPhase("off"), 800)
    const restartTimer = setTimeout(() => setPhase("restart"), 2000)

    return () => {
      clearTimeout(offTimer)
      clearTimeout(restartTimer)
    }
  }, [])

  return (
    <div className="fixed inset-0 bg-black z-[100] flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        {phase === "shrinking" && (
          <motion.div
            key="shrinking"
            className="absolute inset-0 bg-[#f0f0f0]"
            initial={{ scaleY: 1, scaleX: 1 }}
            animate={{
              scaleY: [1, 0.02, 0.02],
              scaleX: [1, 1, 0],
            }}
            transition={{
              duration: 0.8,
              times: [0, 0.6, 1],
              ease: "easeIn",
            }}
          >
            {/* White line effect during CRT shutdown */}
            <motion.div
              className="absolute top-1/2 left-0 right-0 h-1 bg-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={{ duration: 0.8, times: [0, 0.5, 0.8, 1] }}
            />
          </motion.div>
        )}

        {phase === "off" && (
          <motion.div key="off" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
            {/* Tiny white dot like old CRTs */}
            <motion.div
              className="w-2 h-2 bg-white rounded-full mx-auto"
              initial={{ opacity: 1, scale: 1 }}
              animate={{ opacity: 0, scale: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            />
          </motion.div>
        )}

        {phase === "restart" && (
          <motion.div
            key="restart"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center p-4"
          >
            <p className="text-[#888888] text-sm md:text-base mb-4 font-mono">
              It is now safe to turn off your computer.
            </p>
            <button
              onClick={onRestart}
              className="px-4 py-2 md:px-6 md:py-2 bg-[#dddddd] border-2 border-[#999999] text-black text-xs md:text-sm hover:bg-[#eeeeee] active:border-inset font-mono"
            >
              Restart
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

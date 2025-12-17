"use client"

import { motion } from "framer-motion"

interface SleepScreenProps {
  onWake: () => void
}

export function SleepScreen({ onWake }: SleepScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-[100] flex items-center justify-center cursor-pointer"
      onClick={onWake}
    >
      {/* Pulsing sleep indicator like old Macs */}
      <motion.div
        className="w-3 h-3 bg-white rounded-full"
        animate={{
          opacity: [0.2, 1, 0.2],
          scale: [0.9, 1, 0.9],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <p className="absolute bottom-8 text-[#555555] text-xs font-mono">Click anywhere to wake</p>
    </motion.div>
  )
}

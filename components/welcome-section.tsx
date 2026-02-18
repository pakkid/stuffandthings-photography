"use client"

import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"

export function WelcomeSection() {
  return (
    <section className="min-h-screen pt-10 md:pt-6 flex items-center justify-center relative overflow-hidden px-4">
      {/* Dotted background pattern */}
        <div
          className="absolute inset-0 opacity-20 -z-10"
          style={{
            backgroundImage: `radial-gradient(circle, #999999 1px, transparent 1px)`,
            backgroundSize: "16px 16px",
          }}
        />

      <motion.div
        className="mac-window max-w-2xl w-full"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 25,
          delay: 0.2,
        }}
      >
        {/* Title bar */}
        <div className="h-6 bg-gradient-to-b from-white to-[#cccccc] border-b border-[#999999] flex items-center px-2 gap-2">
          <div className="flex gap-1">
            <button className="w-3 h-3 border border-[#666666] bg-gradient-to-b from-white to-[#cccccc]" />
          </div>
          <div className="flex-1 text-center">
            <span className="text-xs font-bold">Welcome</span>
          </div>
          <div className="w-4" />
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            {/* Rainbow stripe */}
            <div className="flex h-2 mb-6 md:mb-8 mx-auto max-w-xs">
              <div className="flex-1 bg-[#61BB46]" />
              <div className="flex-1 bg-[#FDB827]" />
              <div className="flex-1 bg-[#F5821F]" />
              <div className="flex-1 bg-[#E03A3E]" />
              <div className="flex-1 bg-[#963D97]" />
              <div className="flex-1 bg-[#009DDC]" />
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold tracking-tight mb-4 text-balance">
              My Photography
            </h1>
            <p className="text-muted-foreground text-sm md:text-lg mb-6 md:mb-8 text-pretty">
              Welcome to my personal collection of photographs.
              <br className="hidden md:block" />
              <span className="md:hidden"> </span>
              Scroll down to begin the journey.
            </p>

            <motion.button
              className="mac-button text-xs md:text-sm"
              onClick={() => document.getElementById("photos")?.scrollIntoView({ behavior: "smooth" })}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Begin Journey
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <span className="text-[10px] md:text-xs text-muted-foreground">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}>
          <ChevronDown size={16} className="text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  )
}

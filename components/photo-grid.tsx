"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const photos = [
  { src: "/Photos/photo-001.jpg", title: "30s, ISO 2500, 24mm, ƒ/1.78" },
  { src: "/Photos/photo-002.jpg", title: "1/5618s, ISO 80, 24mm, ƒ/1.78" },
  { src: "/Photos/photo-003.jpg", title: "Yeah, I don't even know. Cooked." },
  { src: "/Photos/photo-004.jpg", title: "30s, ISO 1600, 24mm, ƒ/1.78" },
  { src: "/Photos/photo-007.jpg", title: "1/42s, ISO 250, 24mm, ƒ/1.78" },
  { src: "/Photos/photo-008.jpg", title: "1/500s, ISO 100, 108mm, ƒ/2.8" },
  { src: "/Photos/photo-009.jpg", title: "1/521s, ISO 80, 24mm, ƒ/1.78" },
  { src: "/Photos/photo-010.jpg", title: "1/477s, ISO 50, 120mm, ƒ/2.8" },
  { src: "/Photos/photo-011.jpg", title: "1/13158s, ISO 32, 120mm, ƒ/2.8" },
]

export function PhotoGrid() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const navigate = (direction: "prev" | "next") => {
    if (selectedIndex === null) return
    if (direction === "prev") {
      setSelectedIndex(selectedIndex === 0 ? photos.length - 1 : selectedIndex - 1)
    } else {
      setSelectedIndex(selectedIndex === photos.length - 1 ? 0 : selectedIndex + 1)
    }
  }

  return (
    <section id="gallery" className="py-12 md:py-16 px-3 md:px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="mac-window"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        >
          {/* Title bar */}
          <div className="h-5 md:h-6 bg-gradient-to-b from-white to-[#cccccc] border-b border-[#999999] flex items-center px-2 gap-2">
            <div className="w-2.5 md:w-3 h-2.5 md:h-3 border border-[#666666] bg-gradient-to-b from-white to-[#cccccc]" />
            <div className="flex-1 text-center">
              <span className="text-[10px] md:text-xs font-bold">Gallery - {photos.length} items</span>
            </div>
          </div>

          {/* Grid - responsive columns */}
          <div className="p-2 md:p-4 bg-[#dddddd]">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 md:gap-3">
              {photos.map((photo, i) => (
                <motion.button
                  key={i}
                  className="relative group"
                  onClick={() => setSelectedIndex(i)}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="bg-white border border-[#999999] p-0.5 md:p-1 shadow-[2px_2px_0_#666666] group-hover:shadow-[1px_1px_0_#666666] group-hover:translate-x-[1px] group-hover:translate-y-[1px] transition-all">
                    <img
                      src={photo.src || "/placeholder.svg"}
                      alt={photo.title}
                      className="w-full aspect-square object-cover"
                    />
                  </div>
                  <div className="mt-1 text-[9px] md:text-[10px] text-center truncate">{photo.title}</div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Status bar */}
          <div className="h-4 md:h-5 bg-[#eeeeee] border-t border-[#999999] flex items-center px-2">
            <span className="text-[9px] md:text-[10px] text-muted-foreground">Click to view full size</span>
          </div>
        </motion.div>
      </div>

      {/* Lightbox - mobile optimized */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-2 md:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-2 right-2 md:top-4 md:right-4 w-8 h-8 bg-white border border-[#999999] flex items-center justify-center hover:bg-[#cccccc] z-10"
            >
              <X size={16} />
            </button>

            {/* Navigation - repositioned for mobile */}
            <button
              onClick={() => navigate("prev")}
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 bg-white border border-[#999999] flex items-center justify-center hover:bg-[#cccccc]"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => navigate("next")}
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 bg-white border border-[#999999] flex items-center justify-center hover:bg-[#cccccc]"
            >
              <ChevronRight size={18} />
            </button>

            {/* Image window */}
            <motion.div
              className="mac-window max-w-4xl w-full max-h-[85vh] md:max-h-[90vh] overflow-hidden mx-10 md:mx-16"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              key={selectedIndex}
            >
              <div className="h-5 md:h-6 bg-gradient-to-b from-white to-[#cccccc] border-b border-[#999999] flex items-center px-2 gap-2">
                <button
                  onClick={() => setSelectedIndex(null)}
                  className="w-2.5 md:w-3 h-2.5 md:h-3 border border-[#666666] bg-gradient-to-b from-white to-[#cccccc]"
                />
                <div className="flex-1 text-center">
                  <span className="text-[10px] md:text-xs font-bold">{photos[selectedIndex].title}</span>
                </div>
                <span className="text-[9px] md:text-[10px] text-muted-foreground">
                  {selectedIndex + 1} of {photos.length}
                </span>
              </div>
              <div className="p-1.5 md:p-2 bg-[#dddddd]">
                <img
                  src={photos[selectedIndex].src || "/placeholder.svg"}
                  alt={photos[selectedIndex].title}
                  className="w-full h-auto max-h-[65vh] md:max-h-[70vh] object-contain bg-white border border-[#999999]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

const journeyPhotos = [
  {
    src: "/vintage-film-photography-landscape-mountains-sunri.jpg",
    caption: "Where it all began",
    year: "2019",
  },
  {
    src: "/nostalgic-street-photography-rainy-day-urban.jpg",
    caption: "Finding stories in the streets",
    year: "2020",
  },
  {
    src: "/intimate-portrait-photography-natural-light.jpg",
    caption: "The people I've met",
    year: "2021",
  },
  {
    src: "/ethereal-nature-photography-foggy-forest.jpg",
    caption: "Nature's quiet moments",
    year: "2022",
  },
  {
    src: "/travel-photography-coastal-sunset-film-grain.jpg",
    caption: "Chasing light everywhere",
    year: "2023",
  },
]

export function PhotoJourney() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  return (
    <section id="photos" ref={containerRef} className="relative">
      <div className="sticky top-7 md:top-6 z-30 py-2 md:py-4">
        <div className="max-w-4xl mx-auto px-3 md:px-4">
          <motion.div
            className="mac-window"
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="h-5 bg-gradient-to-b from-white to-[#cccccc] border-b border-[#999999] flex items-center px-2">
              <div className="w-2.5 h-2.5 border border-[#666666] bg-gradient-to-b from-white to-[#cccccc]" />
              <span className="flex-1 text-center text-[9px] md:text-[10px] font-bold">The Journey</span>
            </div>
            <div className="p-2 flex items-center gap-2 md:gap-4">
              <span className="text-[10px] md:text-xs text-muted-foreground hidden sm:inline">Progress:</span>
              <div className="flex-1 h-2 md:h-3 bg-white border border-[#999999] overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#61BB46] via-[#FDB827] via-[#F5821F] via-[#E03A3E] via-[#963D97] to-[#009DDC]"
                  style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Journey photos */}
      <div className="space-y-[30vh] md:space-y-[50vh] py-[15vh] md:py-[25vh]">
        {journeyPhotos.map((photo, i) => (
          <JourneyPhoto key={i} photo={photo} index={i} />
        ))}
      </div>
    </section>
  )
}

function JourneyPhoto({ photo, index }: { photo: (typeof journeyPhotos)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1])
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1])
  const y = useTransform(scrollYProgress, [0, 1], [100, 0])

  return (
    <motion.div ref={ref} className="max-w-3xl mx-auto px-3 md:px-4" style={{ opacity, scale, y }}>
      <motion.div
        className="mac-window"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        {/* Title bar */}
        <div className="h-5 md:h-6 bg-gradient-to-b from-white to-[#cccccc] border-b border-[#999999] flex items-center px-2 gap-2">
          <div className="w-2.5 md:w-3 h-2.5 md:h-3 border border-[#666666] bg-gradient-to-b from-white to-[#cccccc]" />
          <div className="flex-1 text-center">
            <span className="text-[10px] md:text-xs font-bold">Photo_{String(index + 1).padStart(2, "0")}.jpg</span>
          </div>
          <span className="text-[9px] md:text-[10px] text-muted-foreground">{photo.year}</span>
        </div>

        {/* Photo */}
        <div className="p-1.5 md:p-2 bg-[#dddddd]">
          <div className="border border-[#999999] bg-white p-0.5 md:p-1">
            <img src={photo.src || "/placeholder.svg"} alt={photo.caption} className="w-full h-auto pixel-hover" />
          </div>
        </div>

        {/* Caption bar */}
        <div className="px-3 md:px-4 py-2 md:py-3 border-t border-[#999999] bg-[#eeeeee]">
          <p className="text-xs md:text-sm text-center italic">"{photo.caption}"</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

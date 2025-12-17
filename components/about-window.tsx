"use client"

import { motion } from "framer-motion"
import { Camera, MapPin, Heart } from "lucide-react"

export function AboutWindow() {
  return (
    <section id="about" className="py-12 md:py-16 px-3 md:px-4">
      <div className="max-w-2xl mx-auto">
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
              <span className="text-[10px] md:text-xs font-bold">About Me</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-3 md:p-6 bg-[#dddddd]">
            <div className="bg-white border border-[#999999] p-4 md:p-6">
              {/* Profile section - stack on mobile */}
              <div className="flex flex-col sm:flex-row gap-4 md:gap-6 items-center sm:items-start">
                {/* Avatar */}
                <div className="w-20 h-20 md:w-24 md:h-24 bg-[#eeeeee] border-2 border-[#999999] flex items-center justify-center shrink-0 overflow-hidden">
                  <img src="/profile.jpg" className="w-full h-full object-cover" />
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <h2 className="text-lg md:text-xl font-bold mb-2">Hello, I'm a photographer.</h2>
                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mb-4">
                    I've been capturing moments since I picked up my first camera. There's something magical about
                    freezing time and sharing the way I see the world. This site is my personal archive - a journey
                    through the images that mean the most to me.
                  </p>

                  <div className="flex flex-wrap justify-center sm:justify-start gap-3 md:gap-4 text-[10px] md:text-xs">
                    <div className="flex items-center gap-1">
                      <MapPin size={12} />
                      <span>Aotearoa, New Zealand</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Camera size={12} />
                      <span>Digital</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart size={12} />
                      <span>Capturing Life</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="my-4 md:my-6 h-px bg-[#999999]" />

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 md:gap-4 text-center">
                <div>
                  <div className="text-xl md:text-2xl font-bold">500+</div>
                  <div className="text-[9px] md:text-[10px] text-muted-foreground uppercase tracking-wider">Photos<br/>Some not so good</div>
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-bold">5</div>
                  <div className="text-[9px] md:text-[10px] text-muted-foreground uppercase tracking-wider">Years</div>
                </div>
                <div>
                  <div className="text-xl md:text-2xl font-bold">3</div>
                  <div className="text-[9px] md:text-[10px] text-muted-foreground uppercase tracking-wider">
                    Countries<br/>I know, so much
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

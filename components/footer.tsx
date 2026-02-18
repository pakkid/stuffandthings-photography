"use client"

import { motion } from "framer-motion"
import { FaInstagram } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";

export function Footer() {
  return (
    <footer id="contact" className="py-12 md:py-16 px-3 md:px-4 border-t border-[#999999]">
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
              <span className="text-[10px] md:text-xs font-bold">Get in Touch</span>
            </div>
          </div>

          <div className="p-4 md:p-6 bg-[#dddddd] text-center">
            <p className="text-xs md:text-sm text-muted-foreground mb-4 md:mb-6">
              Want to collaborate or just say hello?
            </p>

            {/* Buttons - stack on mobile */}
            <div className="flex flex-col sm:flex-row justify-center gap-2 md:gap-4 mb-4 md:mb-6">
              <a
                href="mailto:pakkid@stuffandthings.cc"
                target="_blank"
                className="mac-button inline-flex items-center justify-center gap-2 text-[11px] md:text-xs"
              >
                <IoIosMail size={18} />
                Email
              </a>
              <a href="https://instagram.com/le_snakey/" target="_blank" className="mac-button inline-flex items-center justify-center gap-2 text-[11px] md:text-xs">
                <FaInstagram size={16} />
                Instagram
              </a>
            </div>

            {/* Rainbow footer stripe */}
            <div className="flex h-1 mt-4 md:mt-6 mx-auto max-w-xs">
              <div className="flex-1 bg-[#61BB46]" />
              <div className="flex-1 bg-[#FDB827]" />
              <div className="flex-1 bg-[#F5821F]" />
              <div className="flex-1 bg-[#E03A3E]" />
              <div className="flex-1 bg-[#963D97]" />
              <div className="flex-1 bg-[#009DDC]" />
            </div>

            <p className="text-[9px] md:text-[10px] text-muted-foreground mt-3 md:mt-4">
              © {new Date().getFullYear()} My Photography. Made with nostalgia.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

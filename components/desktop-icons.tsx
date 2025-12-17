"use client"

import { motion } from "framer-motion"
import { Folder, FileImage, Info, Mail } from "lucide-react"

const icons = [
  { icon: Folder, label: "Photos", href: "#photos" },
  { icon: FileImage, label: "Gallery", href: "#gallery" },
  { icon: Info, label: "About Me", href: "#about" },
  { icon: Mail, label: "Contact", href: "#contact" },
]

export function DesktopIcons() {
  return (
    <div className="fixed right-4 top-12 z-40 hidden lg:flex flex-col gap-4">
      {icons.map((item, i) => (
        <motion.a
          key={item.label}
          href={item.href}
          className="flex flex-col items-center gap-1 p-2 hover:bg-black/10 rounded group w-20"
          initial={{ opacity: 0, x: 20, scale: 0 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{
            delay: i * 0.1 + 0.3,
            type: "spring",
            stiffness: 300,
            damping: 25,
          }}
        >
          <div className="w-12 h-12 bg-gradient-to-b from-white to-[#cccccc] border border-[#999999] flex items-center justify-center shadow-[1px_1px_0_#666666]">
            <item.icon size={24} className="text-foreground" />
          </div>
          <span className="text-[10px] text-center bg-white px-1 group-hover:bg-black group-hover:text-white">
            {item.label}
          </span>
        </motion.a>
      ))}
    </div>
  )
}

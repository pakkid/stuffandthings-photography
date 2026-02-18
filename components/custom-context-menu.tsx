"use client"

import { useEffect, useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { RotateCcw, Eye, Maximize2, Minimize2, Home, ExternalLink, Download, Copy, type LucideIcon } from "lucide-react"

interface ContextMenuProps {
  isOpen: boolean
  position: { x: number; y: number }
  menuRef: React.RefObject<HTMLDivElement | null>
  onClose: () => void
  targetElement?: HTMLElement | null
}

interface MenuItem {
  label: string
  icon: LucideIcon
  action: () => void
}

interface MenuSeparator {
  separator: true
}

type MenuItemType = MenuItem | MenuSeparator

export function CustomContextMenu({ isOpen, position, menuRef, onClose, targetElement }: ContextMenuProps) {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [prevPosition, setPrevPosition] = useState<{ x: number; y: number } | null>(null)
  const positionChanged = useRef(false)

  const isImageElement = targetElement?.tagName === "IMG"
  const imageSrc = isImageElement ? (targetElement as HTMLImageElement).src : null

  // Track when position changes
  useEffect(() => {
    if (isOpen && prevPosition && (prevPosition.x !== position.x || prevPosition.y !== position.y)) {
      positionChanged.current = true
    } else {
      positionChanged.current = false
    }
  }, [position.x, position.y, isOpen, prevPosition])

  // Close menu on click outside
  useEffect(() => {
    if (!isOpen) return

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node
      // Check if click is outside the menu
      if (menuRef.current && !menuRef.current.contains(target)) {
        onClose()
      }
    }

    const handleScroll = () => {
      onClose()
    }

    // Use capture phase to ensure we catch clicks reliably
    setTimeout(() => {
      document.addEventListener("click", handleClickOutside, true)
      document.addEventListener("scroll", handleScroll, true)
    }, 0)

    return () => {
      document.removeEventListener("click", handleClickOutside, true)
      document.removeEventListener("scroll", handleScroll, true)
    }
  }, [isOpen, menuRef, onClose])

  // Track fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange)
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange)
  }, [])

  // Update previous position when menu becomes visible
  useEffect(() => {
    if (isOpen) {
      setPrevPosition(position)
    }
  }, [isOpen, position])

  const handleSaveImage = async () => {
    if (!imageSrc) return
    try {
      const response = await fetch(imageSrc)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = imageSrc.split("/").pop() || "image.jpg"
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error("Failed to save image:", error)
    }
    onClose()
  }

  const handleCopyImage = async () => {
    if (!imageSrc) return
    try {
      const response = await fetch(imageSrc)
      const blob = await response.blob()
      await navigator.clipboard.write([
        new ClipboardItem({
          [blob.type]: blob,
        }),
      ])
    } catch (error) {
      console.error("Failed to copy image:", error)
    }
    onClose()
  }

  const imageMenuItems: MenuItemType[] = imageSrc
    ? [
        {
          label: "Open in New Tab",
          icon: ExternalLink,
          action: () => window.open(imageSrc, "_blank"),
        },
        {
          label: "Save Image",
          icon: Download,
          action: handleSaveImage,
        },
        {
          label: "Copy Image",
          icon: Copy,
          action: handleCopyImage,
        },
      ]
    : []

  const defaultMenuItems: MenuItemType[] = [
    {
      label: "Reload",
      icon: RotateCcw,
      action: () => window.location.reload(),
    },
    {
      label: "Go Home",
      icon: Home,
      action: () => window.scrollTo({ top: 0, behavior: "smooth" }),
    },
    {
      label: isFullscreen ? "Exit Full Screen" : "Full Screen",
      icon: isFullscreen ? Minimize2 : Maximize2,
      action: () => {
        if (isFullscreen) {
          document.exitFullscreen()
        } else {
          document.documentElement.requestFullscreen?.()
        }
      },
    },
    { separator: true },
    {
      label: "View on GitHub",
      icon: Eye,
      action: () => window.open("https://github.com/pakkid/stuffandthings-photography", "_blank"),
    },
  ]

  const menuItems = isImageElement ? imageMenuItems : defaultMenuItems

  const MenuContent = ({ pos }: { pos: { x: number; y: number } }) => (
    <motion.div
      ref={menuRef}
      onClick={(e) => {
        e.stopPropagation()
      }}
      onContextMenu={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onClose()
      }}
      style={{
        position: "fixed",
        left: `${pos.x}px`,
        top: `${pos.y}px`,
      }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.15 }}
      className="z-[200] w-48 pointer-events-auto"
    >
      {/* Menu container with shadow */}
      <div className="bg-gradient-to-b from-[#f0f0f0] to-[#e8e8e8] border border-[#999999] shadow-lg">
        {/* Top border highlight */}
        <div className="border-b border-white" />

        {menuItems.map((item, index) => {
          if ("separator" in item) {
            return (
              <div key={`sep-${index}`} className="h-px bg-gradient-to-r from-[#999999] to-white my-1" />
            )
          }

          const Icon = item.icon
          return (
            <button
              key={item.label}
              onClick={(e) => {
                e.stopPropagation()
                item.action()
                onClose()
              }}
              className="w-full px-4 py-2 text-left text-sm font-mono hover:bg-blue-500 hover:text-white active:bg-blue-600 transition-colors flex items-center gap-2 group"
            >
              <Icon size={14} className="group-hover:opacity-100 opacity-75" />
              <span>{item.label}</span>
            </button>
          )
        })}

        {/* Bottom border shadow */}
        <div className="border-t border-[#666666]" />
      </div>
    </motion.div>
  )

  return (
    <AnimatePresence mode="popLayout">
      {isOpen && prevPosition && positionChanged.current && (
        <MenuContent key={`old-${prevPosition.x}-${prevPosition.y}`} pos={prevPosition} />
      )}
      {isOpen && (
        <MenuContent key={`new-${position.x}-${position.y}`} pos={position} />
      )}
    </AnimatePresence>
  )
}


"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Apple, Menu } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface MenuBarProps {
  onShutdown: () => void
  onRestart: () => void
  onSleep: () => void
}

type MenuType = "apple" | "file" | "edit" | "view" | "special" | "mobile" | null

export function MenuBar({ onShutdown, onRestart, onSleep }: MenuBarProps) {
  const [time, setTime] = useState(new Date())
  const [activeMenu, setActiveMenu] = useState<MenuType>(null)
  const [showAboutDialog, setShowAboutDialog] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const emptyTrashAudioRef = useRef<HTMLAudioElement | null>(null)
  const ejectDiskAudioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 60000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setActiveMenu(null)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  useEffect(() => {
    emptyTrashAudioRef.current = new Audio("/Sounds/empty_trash.mp3")
    emptyTrashAudioRef.current.volume = 1

    ejectDiskAudioRef.current = new Audio("/Sounds/eject_disk.mp3")
    ejectDiskAudioRef.current.volume = 0.3

    return () => {
      emptyTrashAudioRef.current?.pause()
      ejectDiskAudioRef.current?.pause()
    }
  }, [])

  const toggleMenu = (menu: MenuType) => {
    setActiveMenu(activeMenu === menu ? null : menu)
  }

  const MenuItem = ({
    children,
    onClick,
    disabled = false,
    shortcut,
  }: {
    children: React.ReactNode
    onClick?: () => void
    disabled?: boolean
    shortcut?: string
  }) => (
    <button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`w-full text-left px-4 py-1 text-[11px] flex items-center justify-between ${
        disabled ? "text-[#999999] cursor-default" : "hover:bg-black hover:text-white"
      }`}
    >
      <span>{children}</span>
      {shortcut && <span className={disabled ? "text-[#bbbbbb]" : "text-[#666666]"}>{shortcut}</span>}
    </button>
  )

  const MenuDivider = () => <div className="h-px bg-[#999999] my-1" />

  const menuDropdownClasses =
    "absolute top-full left-0 mt-px w-48 bg-white border border-[#999999] shadow-[2px_2px_0_#666666] z-50"

  const handleNewWindow = () => {
    window.open(window.location.href, "_blank")
    setActiveMenu(null)
  }

  const handleCloseWindow = () => {
    window.close()
    setActiveMenu(null)
  }

  const handlePrint = () => {
    window.print()
    setActiveMenu(null)
  }

  const handleSelectAll = () => {
    const selection = window.getSelection()
    const range = document.createRange()
    range.selectNodeContents(document.body)
    selection?.removeAllRanges()
    selection?.addRange(range)
    setActiveMenu(null)
  }

  const handleCopy = () => {
    document.execCommand("copy")
    setActiveMenu(null)
  }

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
    setActiveMenu(null)
  }

  const handleScrollToBottom = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })
    setActiveMenu(null)
  }

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
    setActiveMenu(null)
  }

  const handleEmptyTrash = () => {
    if (emptyTrashAudioRef.current) {
      emptyTrashAudioRef.current.currentTime = 0
      emptyTrashAudioRef.current.play().catch(() => {
        // Audio autoplay blocked - that's okay
      })
    }
    setActiveMenu(null)
  }

  const handleEjectDisk = () => {
    if (ejectDiskAudioRef.current) {
      ejectDiskAudioRef.current.currentTime = 0
      ejectDiskAudioRef.current.play().catch(() => {
        // Audio autoplay blocked - that's okay
      })
    }
    setActiveMenu(null)
  }

  return (
    <>
      <header
        ref={menuRef}
        className="fixed top-0 left-0 right-0 z-50 h-7 md:h-6 bg-gradient-to-b from-white to-[#cccccc] border-b border-[#999999] flex items-center justify-between px-2 text-xs"
      >
        <div className="flex items-center gap-0 md:gap-0">
          {/* Apple menu */}
          <div className="relative">
            <button
              onClick={() => toggleMenu("apple")}
              className={`flex items-center gap-1 px-2 py-0.5 ${activeMenu === "apple" ? "bg-black text-white" : "hover:bg-black hover:text-white"}`}
            >
              <Apple size={12} />
            </button>

            <AnimatePresence>
              {activeMenu === "apple" && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className={menuDropdownClasses}
                >
                  <div className="py-1">
                    <MenuItem
                      onClick={() => {
                        setShowAboutDialog(true)
                        setActiveMenu(null)
                      }}
                    >
                      About This Mac
                    </MenuItem>
                    <MenuDivider />
                    <a
                      href="#photos"
                      onClick={() => setActiveMenu(null)}
                      className="block px-4 py-1 hover:bg-black hover:text-white text-[11px]"
                    >
                      Photos
                    </a>
                    <a
                      href="#gallery"
                      onClick={() => setActiveMenu(null)}
                      className="block px-4 py-1 hover:bg-black hover:text-white text-[11px]"
                    >
                      Gallery
                    </a>
                    <a
                      href="#about"
                      onClick={() => setActiveMenu(null)}
                      className="block px-4 py-1 hover:bg-black hover:text-white text-[11px]"
                    >
                      About Me
                    </a>
                    <MenuDivider />
                    <MenuItem
                      onClick={() => {
                        onSleep()
                        setActiveMenu(null)
                      }}
                    >
                      Sleep
                    </MenuItem>
                    <MenuItem
                      onClick={() => {
                        onRestart()
                        setActiveMenu(null)
                      }}
                    >
                      Restart...
                    </MenuItem>
                    <MenuItem
                      onClick={() => {
                        onShutdown()
                        setActiveMenu(null)
                      }}
                    >
                      Shut Down...
                    </MenuItem>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop navigation */}
          <span className="font-bold hidden md:inline px-2">My Photography</span>

          <div className="relative hidden md:block">
            <button
              onClick={() => toggleMenu("file")}
              className={`px-2 py-0.5 ${activeMenu === "file" ? "bg-black text-white" : "hover:bg-black hover:text-white"}`}
            >
              File
            </button>
            <AnimatePresence>
              {activeMenu === "file" && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className={menuDropdownClasses}
                >
                  <div className="py-1">
                    <MenuItem onClick={handleNewWindow} shortcut="⌘N">
                      New Window
                    </MenuItem>
                    <MenuItem disabled shortcut="⌘O">
                      Open...
                    </MenuItem>
                    <MenuDivider />
                    <MenuItem onClick={handleCloseWindow} shortcut="⌘W">
                      Close Window
                    </MenuItem>
                    <MenuItem disabled shortcut="⌘S">
                      Save
                    </MenuItem>
                    <MenuItem disabled>Save As...</MenuItem>
                    <MenuDivider />
                    <MenuItem disabled>Page Setup...</MenuItem>
                    <MenuItem onClick={handlePrint} shortcut="⌘P">
                      Print...
                    </MenuItem>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative hidden md:block">
            <button
              onClick={() => toggleMenu("edit")}
              className={`px-2 py-0.5 ${activeMenu === "edit" ? "bg-black text-white" : "hover:bg-black hover:text-white"}`}
            >
              Edit
            </button>
            <AnimatePresence>
              {activeMenu === "edit" && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className={menuDropdownClasses}
                >
                  <div className="py-1">
                    <MenuItem disabled shortcut="⌘Z">
                      Undo
                    </MenuItem>
                    <MenuItem disabled shortcut="⌘Y">
                      Redo
                    </MenuItem>
                    <MenuDivider />
                    <MenuItem disabled shortcut="⌘X">
                      Cut
                    </MenuItem>
                    <MenuItem onClick={handleCopy} shortcut="⌘C">
                      Copy
                    </MenuItem>
                    <MenuItem disabled shortcut="⌘V">
                      Paste
                    </MenuItem>
                    <MenuItem disabled>Clear</MenuItem>
                    <MenuDivider />
                    <MenuItem onClick={handleSelectAll} shortcut="⌘A">
                      Select All
                    </MenuItem>
                    <MenuItem disabled>Show Clipboard</MenuItem>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative hidden md:block">
            <button
              onClick={() => toggleMenu("view")}
              className={`px-2 py-0.5 ${activeMenu === "view" ? "bg-black text-white" : "hover:bg-black hover:text-white"}`}
            >
              View
            </button>
            <AnimatePresence>
              {activeMenu === "view" && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className={menuDropdownClasses}
                >
                  <div className="py-1">
                    <MenuItem disabled>by Small Icon</MenuItem>
                    <MenuItem disabled>by Icon</MenuItem>
                    <MenuItem disabled>by Name</MenuItem>
                    <MenuItem disabled>by Date</MenuItem>
                    <MenuDivider />
                    <MenuItem onClick={handleScrollToTop}>Scroll to Top</MenuItem>
                    <MenuItem onClick={handleScrollToBottom}>Scroll to Bottom</MenuItem>
                    <MenuDivider />
                    <MenuItem onClick={handleToggleFullscreen}>Toggle Fullscreen</MenuItem>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative hidden md:block">
            <button
              onClick={() => toggleMenu("special")}
              className={`px-2 py-0.5 ${activeMenu === "special" ? "bg-black text-white" : "hover:bg-black hover:text-white"}`}
            >
              Special
            </button>
            <AnimatePresence>
              {activeMenu === "special" && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className={menuDropdownClasses}
                >
                  <div className="py-1">
                    <MenuItem disabled>Clean Up Selection</MenuItem>
                    <MenuItem disabled>Clean Up All</MenuItem>
                    <MenuDivider />
                    <MenuItem onClick={handleEmptyTrash}>Empty Trash...</MenuItem>
                    <MenuItem onClick={handleEjectDisk}>Eject Disk</MenuItem>
                    <MenuDivider />
                    <MenuItem
                      onClick={() => {
                        onRestart()
                        setActiveMenu(null)
                      }}
                    >
                      Restart
                    </MenuItem>
                    <MenuItem
                      onClick={() => {
                        onShutdown()
                        setActiveMenu(null)
                      }}
                    >
                      Shut Down
                    </MenuItem>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <span className="font-bold md:hidden text-[11px] px-2">My Photography</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] md:text-xs">
            {time.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
          </span>

          <button onClick={() => toggleMenu("mobile")} className="md:hidden p-1 hover:bg-black hover:text-white">
            <Menu size={14} />
          </button>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {activeMenu === "mobile" && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="absolute top-full right-2 mt-px w-40 bg-white border border-[#999999] shadow-[2px_2px_0_#666666] z-50 md:hidden"
            >
              <div className="py-1">
                <a
                  href="#photos"
                  onClick={() => setActiveMenu(null)}
                  className="block px-4 py-2 hover:bg-black hover:text-white text-[11px]"
                >
                  Photos
                </a>
                <a
                  href="#gallery"
                  onClick={() => setActiveMenu(null)}
                  className="block px-4 py-2 hover:bg-black hover:text-white text-[11px]"
                >
                  Gallery
                </a>
                <a
                  href="#about"
                  onClick={() => setActiveMenu(null)}
                  className="block px-4 py-2 hover:bg-black hover:text-white text-[11px]"
                >
                  About Me
                </a>
                <a
                  href="#contact"
                  onClick={() => setActiveMenu(null)}
                  className="block px-4 py-2 hover:bg-black hover:text-white text-[11px]"
                >
                  Contact
                </a>
                <MenuDivider />
                <MenuItem
                  onClick={() => {
                    onSleep()
                    setActiveMenu(null)
                  }}
                >
                  Sleep
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    onRestart()
                    setActiveMenu(null)
                  }}
                >
                  Restart
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    onShutdown()
                    setActiveMenu(null)
                  }}
                >
                  Shut Down
                </MenuItem>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {showAboutDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 z-[60] flex items-center justify-center p-4"
            onClick={() => setShowAboutDialog(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#f0f0f0] border-2 border-[#ffffff] border-r-[#666666] border-b-[#666666] shadow-[2px_2px_0_#333333] w-full max-w-xs"
            >
              {/* Title bar */}
              <div className="h-5 bg-gradient-to-b from-[#ffffff] to-[#cccccc] border-b border-[#999999] flex items-center justify-center relative">
                <button
                  onClick={() => setShowAboutDialog(false)}
                  className="absolute left-2 w-3 h-3 bg-[#ff5f57] border border-[#e33e32] rounded-full"
                />
                <span className="text-[10px] font-bold">About This Mac</span>
              </div>
              {/* Content */}
              <div className="p-4 text-center">
                <div className="w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                  {/* Rainbow Apple logo */}
                  <Apple size={48} className="text-[#333333]" />
                </div>
                <h3 className="font-bold text-sm mb-1">My Photography</h3>
                <p className="text-[10px] text-[#666666] mb-2">System 7.5.3</p>
                <div className="h-px bg-[#999999] my-2" />
                <p className="text-[10px] text-[#666666]">Built with love and nostalgia</p>
                <p className="text-[10px] text-[#666666] mt-1">© 2025</p>
                <button
                  onClick={() => setShowAboutDialog(false)}
                  className="mt-3 px-4 py-1 bg-[#dddddd] border-2 border-[#ffffff] border-r-[#666666] border-b-[#666666] text-[11px] hover:bg-[#eeeeee] active:border-[#666666] active:border-r-[#ffffff] active:border-b-[#ffffff]"
                >
                  OK
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

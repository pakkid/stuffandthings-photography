"use client"

import { useState, useEffect } from "react"
import { AnimatePresence } from "framer-motion"
import { WelcomeSection } from "@/components/welcome-section"
import { PhotoJourney } from "@/components/photo-journey"
import { PhotoGrid } from "@/components/photo-grid"
import { AboutWindow } from "@/components/about-window"
import { Footer } from "@/components/footer"
import { DesktopIcons } from "@/components/desktop-icons"
import { MenuBar } from "@/components/menu-bar"
import { BootScreen } from "@/components/boot-screen"
import { ShutdownScreen } from "@/components/shutdown-screen"
import { SleepScreen } from "@/components/sleep-screen"
import { CustomContextMenu } from "@/components/custom-context-menu"
import { useContextMenu } from "@/hooks/use-context-menu"

export default function Home() {
  const [isBooting, setIsBooting] = useState(true)
  const [isShutdown, setIsShutdown] = useState(false)
  const [isSleeping, setIsSleeping] = useState(false)
  const [isRestart, setIsRestart] = useState(false)
  const { isOpen, position, menuRef, handleContextMenu, closeMenu, targetElement } = useContextMenu()

  useEffect(() => {
    const body = document.body

    if (isSleeping) {
      body.classList.add("overflow-hidden", "no-scrollbar")
    } else {
      body.classList.remove("overflow-hidden", "no-scrollbar")
    }

    return () => {
      body.classList.remove("overflow-hidden", "no-scrollbar")
    }
  }, [isSleeping])

  const handleBootComplete = () => {
    setIsBooting(false)
  }

  const handleShutdown = () => {
    setIsShutdown(true)
  }

  const handleRestart = () => {
    setIsShutdown(false)
    setIsSleeping(false)
    setIsRestart(true)
    setIsBooting(true)
  }

  const handleSleep = () => {
    setIsSleeping(true)
  }

  const handleWake = () => {
    setIsSleeping(false)
  }

  if (isShutdown) {
    return <ShutdownScreen onRestart={handleRestart} />
  }

  if (isBooting) {
    return <BootScreen onBootComplete={handleBootComplete} skipPowerButton={isRestart} />
  }

  return (
    <main className="min-h-screen relative" onContextMenu={handleContextMenu as any}>
      <AnimatePresence>{isSleeping && <SleepScreen onWake={handleWake} />}</AnimatePresence>

      <CustomContextMenu isOpen={isOpen} position={position} menuRef={menuRef} onClose={closeMenu} targetElement={targetElement} />

      <MenuBar onShutdown={handleShutdown} onRestart={handleRestart} onSleep={handleSleep} />
      <WelcomeSection />
      <DesktopIcons />
      <PhotoJourney />
      <PhotoGrid />
      <AboutWindow />
      <Footer />
    </main>
  )
}

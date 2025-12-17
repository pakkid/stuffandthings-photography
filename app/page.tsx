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

export default function Home() {
  const [isBooting, setIsBooting] = useState(true)
  const [isShutdown, setIsShutdown] = useState(false)
  const [isSleeping, setIsSleeping] = useState(false)
  const [isRestart, setIsRestart] = useState(false)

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
    <main className="min-h-screen relative">
      <AnimatePresence>{isSleeping && <SleepScreen onWake={handleWake} />}</AnimatePresence>

      <MenuBar onShutdown={handleShutdown} onRestart={handleRestart} onSleep={handleSleep} />
      <DesktopIcons />
      <WelcomeSection />
      <PhotoJourney />
      <PhotoGrid />
      <AboutWindow />
      <Footer />
    </main>
  )
}

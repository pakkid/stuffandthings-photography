import { useState, useCallback, useRef } from "react"

export interface ContextMenuPosition {
  x: number
  y: number
}

export function useContextMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [position, setPosition] = useState<ContextMenuPosition>({ x: 0, y: 0 })
  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const handleContextMenu = useCallback((e: MouseEvent) => {
    e.preventDefault()

    // Calculate position, accounting for viewport boundaries
    let x = e.clientX
    let y = e.clientY

    // Adjust if menu would overflow right
    if (menuRef.current) {
      const menuWidth = 200 // approximate menu width
      const menuHeight = 300 // approximate menu height
      const padding = 10

      if (x + menuWidth + padding > window.innerWidth) {
        x = window.innerWidth - menuWidth - padding
      }
      if (y + menuHeight + padding > window.innerHeight) {
        y = window.innerHeight - menuHeight - padding
      }
    }

    setPosition({ x, y })
    setTargetElement(e.target as HTMLElement)
    setIsOpen(true)
  }, [])

  const closeMenu = useCallback(() => {
    setIsOpen(false)
    setTargetElement(null)
  }, [])

  return { isOpen, position, menuRef, handleContextMenu, closeMenu, targetElement }
}

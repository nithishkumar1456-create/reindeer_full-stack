'use client'

// ============================================
// Reindeer.com - Custom Cursor
// Soft glowing cursor with hover/click states
// ============================================

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useUIStore } from '@/lib/stores/ui-store'

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false)
  const [isTouch, setIsTouch] = useState(false)
  const cursorVariant = useUIStore((state) => state.cursorVariant)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  // Smooth spring animation for cursor movement
  const springConfig = { damping: 25, stiffness: 300 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)

  useEffect(() => {
    // Check if device supports touch
    const checkTouch = () => {
      setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0)
    }
    checkTouch()

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    const handleMouseEnter = () => {
      setIsVisible(true)
    }

    if (!isTouch) {
      window.addEventListener('mousemove', moveCursor)
      document.addEventListener('mouseleave', handleMouseLeave)
      document.addEventListener('mouseenter', handleMouseEnter)

      // Add custom-cursor-active class to body
      document.body.classList.add('custom-cursor-active')
    }

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
      document.body.classList.remove('custom-cursor-active')
    }
  }, [cursorX, cursorY, isTouch])

  // Don't render on touch devices
  if (isTouch) return null

  const variants = {
    default: {
      scale: 1,
      opacity: 0.6,
    },
    hover: {
      scale: 1.5,
      opacity: 0.8,
    },
    click: {
      scale: 0.8,
      opacity: 1,
    },
  }

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        initial={{ opacity: 0 }}
        animate={{
          opacity: isVisible ? 1 : 0,
        }}
      >
        <motion.div
          className="flex items-center justify-center"
          style={{
            transform: 'translate(-50%, -50%)',
          }}
          variants={variants}
          animate={cursorVariant}
          transition={{ type: 'spring', stiffness: 500, damping: 28 }}
        >
          {/* Outer glow */}
          <div className="absolute h-10 w-10 rounded-full bg-primary/20 blur-md" />

          {/* Inner cursor */}
          <div className="relative h-4 w-4 rounded-full bg-primary" />
        </motion.div>
      </motion.div>

      {/* Trailing cursor */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998]"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        initial={{ opacity: 0 }}
        animate={{
          opacity: isVisible ? 0.3 : 0,
        }}
        transition={{ delay: 0.05 }}
      >
        <div
          className="h-8 w-8 rounded-full border-2 border-primary/50"
          style={{
            transform: 'translate(-50%, -50%)',
          }}
        />
      </motion.div>
    </>
  )
}

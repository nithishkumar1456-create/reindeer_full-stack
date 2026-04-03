'use client'

// ============================================
// Reindeer.com - Floating Particles
// Ambient floating particles with parallax effect
// ============================================

import { useEffect, useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useUIStore } from '@/lib/stores/ui-store'

interface Particle {
  id: number
  x: number
  y: number
  size: number
  duration: number
  delay: number
  opacity: number
}

export function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([])
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)
  const showParticles = useUIStore((state) => state.showParticles)

  // Generate random particles
  useEffect(() => {
    const generateParticles = () => {
      const newParticles: Particle[] = []
      const count = typeof window !== 'undefined' && window.innerWidth < 768 ? 15 : 25

      for (let i = 0; i < count; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 4 + 2,
          duration: Math.random() * 20 + 15,
          delay: Math.random() * 5,
          opacity: Math.random() * 0.3 + 0.1,
        })
      }

      setParticles(newParticles)
    }

    generateParticles()
  }, [])

  // Handle mouse movement for parallax effect
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!containerRef.current) return

    const rect = containerRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height

    setMousePosition({ x: x - 0.5, y: y - 0.5 })
  }, [])

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [handleMouseMove])

  if (!showParticles) return null

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-primary/30"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          initial={{ opacity: 0 }}
          animate={{
            opacity: particle.opacity,
            x: mousePosition.x * 30 * (particle.size / 6),
            y: mousePosition.y * 30 * (particle.size / 6),
          }}
          transition={{
            opacity: { duration: 1, delay: particle.delay },
            x: { type: 'spring', stiffness: 50, damping: 30 },
            y: { type: 'spring', stiffness: 50, damping: 30 },
          }}
        >
          {/* Floating animation */}
          <motion.div
            className="h-full w-full rounded-full bg-inherit"
            animate={{
              y: [0, -20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              repeatType: 'loop',
              ease: 'easeInOut',
              delay: particle.delay,
            }}
          />
        </motion.div>
      ))}

      {/* Subtle gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50" />
    </div>
  )
}

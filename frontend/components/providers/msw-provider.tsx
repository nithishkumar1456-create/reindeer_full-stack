'use client'

// ============================================
// Reindeer.com - MSW Provider
// Initializes Mock Service Worker in development
// ============================================

import { useEffect, useState } from 'react'

interface MSWProviderProps {
  children: React.ReactNode
}

export function MSWProvider({ children }: MSWProviderProps) {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    async function enableMocking() {
      // Only enable mocking in development when NEXT_PUBLIC_ENABLE_MOCKS is true
      if (
        process.env.NODE_ENV !== 'development' ||
        process.env.NEXT_PUBLIC_ENABLE_MOCKS !== 'true'
      ) {
        setIsReady(true)
        return
      }

      try {
        const { worker } = await import('@/mocks/browser')
        await worker.start({
          onUnhandledRequest: 'bypass',
          quiet: true,
        })
        console.log('[MSW] Mock Service Worker started')
      } catch (error) {
        console.warn('[MSW] Failed to start:', error)
      }

      setIsReady(true)
    }

    enableMocking()
  }, [])

  // Show nothing while initializing mocks to prevent hydration issues
  if (!isReady) {
    return null
  }

  return <>{children}</>
}

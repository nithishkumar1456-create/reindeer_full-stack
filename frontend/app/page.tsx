'use client'

// ============================================
// Reindeer.com - Home Page
// Main landing page with hero and store listing
// ============================================

import { useEffect, useState } from 'react'
import { HeroSection } from '@/components/home/hero-section'
import { StoreList } from '@/components/home/store-list'
import { PageTransition } from '@/components/common/page-transition'
import type { Store } from '@/types'

// Import mock data directly for now (will be replaced by API calls)
import { mockStores } from '@/mocks/data/stores'

export default function HomePage() {
  const [stores, setStores] = useState<Store[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate API call with mock data
    const fetchStores = async () => {
      setIsLoading(true)
      try {
        // In production, this would be an API call:
        // const response = await api.get<Store[]>(ENDPOINTS.stores.list)
        // setStores(response.data)

        // For now, use mock data with a simulated delay
        await new Promise((resolve) => setTimeout(resolve, 500))
        setStores(mockStores)
      } catch (error) {
        console.error('Failed to fetch stores:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchStores()
  }, [])

  return (
    <PageTransition>
      <HeroSection />
      <StoreList stores={stores} isLoading={isLoading} />
    </PageTransition>
  )
}

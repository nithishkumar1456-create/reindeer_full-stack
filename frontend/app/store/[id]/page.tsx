'use client'

// ============================================
// Reindeer.com - Store Menu Page
// Displays store details and menu items
// ============================================

import { useEffect, useState } from 'react'
import { use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Star, Clock, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { FoodCard } from '@/components/store/food-card'
import { PageTransition } from '@/components/common/page-transition'
import { CustomizationPanel } from '@/components/customization/customization-panel'
import { useUIStore } from '@/lib/stores/ui-store'
import type { Store, Dish } from '@/types'

// Import mock data
import { getStoreById } from '@/mocks/data/stores'
import { getDishesByStoreId } from '@/mocks/data/dishes'

interface StorePageProps {
  params: Promise<{ id: string }>
}

export default function StorePage({ params }: StorePageProps) {
  const { id } = use(params)
  const [store, setStore] = useState<Store | null>(null)
  const [dishes, setDishes] = useState<Dish[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const setCursorVariant = useUIStore((state) => state.setCursorVariant)

  useEffect(() => {
    const fetchStoreData = async () => {
      setIsLoading(true)
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 300))
        const storeData = getStoreById(id)
        const dishData = getDishesByStoreId(id)

        setStore(storeData || null)
        setDishes(dishData)
      } catch (error) {
        console.error('Failed to fetch store:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchStoreData()
  }, [id])

  if (isLoading) {
    return <StorePageSkeleton />
  }

  if (!store) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center">
        <h1 className="text-2xl font-bold">Store not found</h1>
        <p className="mt-2 text-muted-foreground">
          The store you are looking for does not exist.
        </p>
        <Button asChild className="mt-4">
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    )
  }

  return (
    <PageTransition>
      {/* Store Header */}
      <section className="relative">
        {/* Hero Image */}
        <div className="relative h-64 w-full md:h-80 lg:h-96">
          <Image
            src={store.image}
            alt={store.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        </div>

        {/* Back Button */}
        <div className="absolute top-4 left-4">
          <Button
            variant="secondary"
            size="sm"
            className="gap-2 bg-background/80 backdrop-blur-sm"
            asChild
            onMouseEnter={() => setCursorVariant('hover')}
            onMouseLeave={() => setCursorVariant('default')}
          >
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Link>
          </Button>
        </div>

        {/* Store Info Overlay */}
        <div className="container relative mx-auto -mt-24 px-4 md:-mt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-card/90 p-6 shadow-xl backdrop-blur-md md:p-8"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="flex items-start gap-4">
                {/* Store Logo */}
                {store.logo && (
                  <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border bg-white shadow-md md:h-20 md:w-20">
                    <Image
                      src={store.logo}
                      alt={`${store.name} logo`}
                      width={80}
                      height={80}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div>
                  <h1 className="text-2xl font-bold text-foreground md:text-3xl">
                    {store.name}
                  </h1>

                  {/* Cuisine Tags */}
                  <div className="mt-2 flex flex-wrap gap-2">
                    {store.cuisine.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Store Details */}
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium text-foreground">
                        {store.rating.toFixed(1)}
                      </span>
                      <span>({store.reviewCount} reviews)</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{store.deliveryTime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span className="line-clamp-1">{store.address}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Status & Delivery */}
              <div className="flex flex-col items-end gap-2">
                <Badge
                  variant={store.isOpen ? 'default' : 'secondary'}
                  className="text-sm"
                >
                  {store.isOpen ? 'Open Now' : 'Closed'}
                </Badge>
                <p className="text-sm text-muted-foreground">
                  ${store.deliveryFee.toFixed(2)} delivery fee
                </p>
                <p className="text-sm text-muted-foreground">
                  ${store.minimumOrder.toFixed(2)} minimum
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="mt-4 text-muted-foreground">{store.description}</p>
          </motion.div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-2xl font-bold text-foreground">Menu</h2>

          {dishes.length === 0 ? (
            <p className="text-muted-foreground">
              No dishes available at this time.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {dishes.map((dish, index) => (
                <FoodCard key={dish.id} dish={dish} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Customization Panel */}
      <CustomizationPanel />
    </PageTransition>
  )
}

function StorePageSkeleton() {
  return (
    <div>
      <Skeleton className="h-64 w-full md:h-80 lg:h-96" />
      <div className="container mx-auto -mt-24 px-4 md:-mt-32">
        <div className="rounded-2xl bg-card/90 p-6 backdrop-blur-md md:p-8">
          <div className="flex gap-4">
            <Skeleton className="h-16 w-16 rounded-xl md:h-20 md:w-20" />
            <div className="flex-1">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="mt-2 h-4 w-32" />
              <Skeleton className="mt-3 h-4 w-64" />
            </div>
          </div>
          <Skeleton className="mt-4 h-16 w-full" />
        </div>
      </div>
      <div className="container mx-auto px-4 py-12">
        <Skeleton className="mb-8 h-8 w-32" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="overflow-hidden rounded-xl bg-card/50">
              <Skeleton className="aspect-[4/3] w-full" />
              <div className="p-4">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="mt-2 h-4 w-full" />
                <Skeleton className="mt-4 h-8 w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

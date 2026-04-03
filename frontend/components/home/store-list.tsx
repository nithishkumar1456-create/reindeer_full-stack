'use client'

// ============================================
// Reindeer.com - Store List Section
// Grid display of available stores
// ============================================

import { motion } from 'framer-motion'
import { StoreCard } from '@/components/store/store-card'
import { Skeleton } from '@/components/ui/skeleton'
import type { Store } from '@/types'

interface StoreListProps {
  stores: Store[]
  isLoading?: boolean
}

export function StoreList({ stores, isLoading = false }: StoreListProps) {
  return (
    <section id="stores" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            Featured Restaurants
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Handpicked restaurants committed to quality, nutrition, and
            sustainable practices.
          </p>
        </motion.div>

        {/* Store Grid */}
        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <StoreCardSkeleton key={i} />
            ))}
          </div>
        ) : stores.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-muted-foreground">
              No stores available at the moment.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {stores.map((store, index) => (
              <StoreCard key={store.id} store={store} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function StoreCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl bg-card/50">
      <Skeleton className="aspect-[16/10] w-full" />
      <div className="p-4">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="mt-2 h-4 w-1/2" />
        <Skeleton className="mt-3 h-4 w-full" />
        <Skeleton className="mt-2 h-4 w-full" />
      </div>
    </div>
  )
}

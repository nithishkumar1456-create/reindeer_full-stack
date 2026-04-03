'use client'

// ============================================
// Reindeer.com - Store Card
// Animated card for displaying restaurant info
// ============================================

import Image from 'next/image'
import Link from 'next/link'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import { Star, Clock, DollarSign } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useUIStore } from '@/lib/stores/ui-store'
import type { Store } from '@/types'
import { cn } from '@/lib/utils'

interface StoreCardProps {
  store: Store
  index?: number
}

export function StoreCard({ store, index = 0 }: StoreCardProps) {
  const setCursorVariant = useUIStore((state) => state.setCursorVariant)

  // 3D Tilt Effect
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useTransform(y, [-100, 100], [10, -10])
  const rotateY = useTransform(x, [-100, 100], [-10, 10])

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    x.set(event.clientX - centerX)
    y.set(event.clientY - centerY)
  }

  function handleMouseLeave() {
    x.set(0)
    y.set(0)
    setCursorVariant('default')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      style={{ perspective: 1000 }}
    >
      <Link
        href={`/store/${store.id}`}
        onMouseEnter={() => setCursorVariant('hover')}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
      >
        <motion.div
          style={{ rotateX, rotateY }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        >
          <Card className="group overflow-hidden border-0 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20">
            {/* Image Container */}
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={store.image}
                alt={store.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Status Badge */}
              <div className="absolute top-3 left-3">
                <Badge
                  variant={store.isOpen ? 'default' : 'secondary'}
                  className={cn(
                    'backdrop-blur-sm',
                    store.isOpen
                      ? 'bg-primary/90 text-primary-foreground'
                      : 'bg-muted/90 text-muted-foreground'
                  )}
                >
                  {store.isOpen ? 'Open' : 'Closed'}
                </Badge>
              </div>

              {/* Rating Badge */}
              <div className="absolute top-3 right-3">
                <div className="flex items-center gap-1 rounded-full bg-black/50 px-2 py-1 backdrop-blur-sm">
                  <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium text-white">
                    {store.rating.toFixed(1)}
                  </span>
                </div>
              </div>

              {/* Store Logo */}
              {store.logo && (
                <div className="absolute bottom-3 left-3">
                  <div className="h-12 w-12 overflow-hidden rounded-xl border-2 border-white/20 bg-white shadow-lg">
                    <Image
                      src={store.logo}
                      alt={`${store.name} logo`}
                      width={48}
                      height={48}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>

            <CardContent className="p-4">
              {/* Store Name */}
              <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                {store.name}
              </h3>

              {/* Cuisine Tags */}
              <div className="mt-1 flex flex-wrap gap-1">
                {store.cuisine.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-muted-foreground"
                  >
                    {tag}
                    {store.cuisine.indexOf(tag) < 2 && store.cuisine.length > 1 && ' • '}
                  </span>
                ))}
              </div>

              {/* Delivery Info */}
              <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{store.deliveryTime}</span>
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign className="h-4 w-4" />
                  <span>
                    {store.deliveryFee === 0
                      ? 'Free delivery'
                      : `$${store.deliveryFee.toFixed(2)} delivery`}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                {store.description}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </Link>
    </motion.div>
  )
}

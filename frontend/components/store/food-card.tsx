'use client'

// ============================================
// Reindeer.com - Food Card
// Animated card for displaying dish info
// ============================================

import Image from 'next/image'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import { Plus, Leaf, Wheat, Flame } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { NutritionBadges } from './nutrition-badges'
import { useUIStore } from '@/lib/stores/ui-store'
import type { Dish } from '@/types'
import { cn } from '@/lib/utils'

interface FoodCardProps {
  dish: Dish
  index?: number
}

export function FoodCard({ dish, index = 0 }: FoodCardProps) {
  const { openCustomization, setCursorVariant } = useUIStore()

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

  const handleAddClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    openCustomization(dish)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={{ rotateX, rotateY }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        onMouseEnter={() => setCursorVariant('hover')}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        onClick={() => openCustomization(dish)}
        className="cursor-pointer"
      >
        <Card className="group overflow-hidden border-0 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20">
          {/* Image Container */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={dish.image}
              alt={dish.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            {/* Dietary Badges */}
            <div className="absolute top-2 left-2 flex flex-wrap gap-1">
              {dish.isVegan && (
                <Badge className="bg-green-500/90 text-white backdrop-blur-sm">
                  <Leaf className="mr-1 h-3 w-3" />
                  Vegan
                </Badge>
              )}
              {dish.isVegetarian && !dish.isVegan && (
                <Badge className="bg-green-600/90 text-white backdrop-blur-sm">
                  <Leaf className="mr-1 h-3 w-3" />
                  Vegetarian
                </Badge>
              )}
              {dish.isGlutenFree && (
                <Badge className="bg-amber-500/90 text-white backdrop-blur-sm">
                  <Wheat className="mr-1 h-3 w-3" />
                  GF
                </Badge>
              )}
            </div>

            {/* Popular Badge */}
            {dish.isPopular && (
              <div className="absolute top-2 right-2">
                <Badge className="bg-accent text-accent-foreground backdrop-blur-sm">
                  <Flame className="mr-1 h-3 w-3" />
                  Popular
                </Badge>
              </div>
            )}

            {/* Price */}
            <div className="absolute bottom-2 right-2">
              <span className="rounded-full bg-black/60 px-3 py-1 text-lg font-bold text-white backdrop-blur-sm">
                ${dish.price.toFixed(2)}
              </span>
            </div>
          </div>

          <CardContent className="p-4">
            {/* Dish Name */}
            <h3 className="text-base font-semibold text-foreground transition-colors group-hover:text-primary">
              {dish.name}
            </h3>

            {/* Description */}
            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
              {dish.description}
            </p>

            {/* Nutrition Preview */}
            <div className="mt-3">
              <NutritionBadges nutrition={dish.nutrition} compact />
            </div>

            {/* Add Button */}
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                {dish.preparationTime && `${dish.preparationTime} min`}
              </span>
              <Button
                size="sm"
                className="gap-1 transition-all active:scale-90"
                onClick={handleAddClick}
                onMouseEnter={() => setCursorVariant('click')}
                onMouseLeave={() => setCursorVariant('hover')}
              >
                <Plus className="h-4 w-4" />
                Add
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}

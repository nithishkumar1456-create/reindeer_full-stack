'use client'

// ============================================
// Reindeer.com - Nutrition Badges
// Compact nutrition info display
// ============================================

import { motion } from 'framer-motion'
import { Beef, Wheat, Droplet, Flame } from 'lucide-react'
import type { Nutrition } from '@/types'
import { cn } from '@/lib/utils'

interface NutritionBadgesProps {
  nutrition: Nutrition
  compact?: boolean
  animated?: boolean
  className?: string
}

export function NutritionBadges({
  nutrition,
  compact = false,
  animated = false,
  className,
}: NutritionBadgesProps) {
  const items = [
    {
      label: 'Protein',
      value: nutrition.protein,
      unit: 'g',
      icon: Beef,
      color: 'bg-protein/10 text-protein border-protein/20',
    },
    {
      label: 'Carbs',
      value: nutrition.carbs,
      unit: 'g',
      icon: Wheat,
      color: 'bg-carbs/10 text-carbs border-carbs/20',
    },
    {
      label: 'Fats',
      value: nutrition.fats,
      unit: 'g',
      icon: Droplet,
      color: 'bg-fats/10 text-fats border-fats/20',
    },
    {
      label: 'Cal',
      value: nutrition.calories,
      unit: '',
      icon: Flame,
      color: 'bg-calories/10 text-calories border-calories/20',
    },
  ]

  const Wrapper = animated ? motion.div : 'div'
  const ItemWrapper = animated ? motion.div : 'div'

  return (
    <Wrapper
      className={cn('flex flex-wrap gap-2', className)}
      {...(animated && {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { staggerChildren: 0.1 },
      })}
    >
      {items.map((item, index) => (
        <ItemWrapper
          key={item.label}
          {...(animated && {
            initial: { opacity: 0, scale: 0.8 },
            animate: { opacity: 1, scale: 1 },
            transition: { delay: index * 0.1 },
          })}
        >
          <div
            className={cn(
              'flex items-center gap-1 rounded-full border px-2 py-1',
              item.color,
              compact ? 'text-xs' : 'text-sm'
            )}
          >
            <item.icon className={cn(compact ? 'h-3 w-3' : 'h-4 w-4')} />
            <span className="font-medium">
              {Math.round(item.value)}
              {item.unit}
            </span>
            {!compact && (
              <span className="text-muted-foreground">{item.label}</span>
            )}
          </div>
        </ItemWrapper>
      ))}
    </Wrapper>
  )
}

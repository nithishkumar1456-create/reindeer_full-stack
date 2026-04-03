'use client'

// ============================================
// Reindeer.com - Nutrition Display
// Detailed nutrition info with animated progress bars
// ============================================

import { motion, AnimatePresence } from 'framer-motion'
import { Beef, Wheat, Droplet, Flame } from 'lucide-react'
import type { Nutrition } from '@/types'
import { DAILY_VALUES } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface NutritionDisplayProps {
  nutrition: Nutrition
  previousNutrition?: Nutrition
  showDailyValue?: boolean
  className?: string
}

export function NutritionDisplay({
  nutrition,
  previousNutrition,
  showDailyValue = true,
  className,
}: NutritionDisplayProps) {
  const items = [
    {
      label: 'Protein',
      value: nutrition.protein,
      previousValue: previousNutrition?.protein,
      dailyValue: DAILY_VALUES.protein,
      unit: 'g',
      icon: Beef,
      color: 'protein',
      bgClass: 'bg-protein',
      textClass: 'text-protein',
    },
    {
      label: 'Carbs',
      value: nutrition.carbs,
      previousValue: previousNutrition?.carbs,
      dailyValue: DAILY_VALUES.carbs,
      unit: 'g',
      icon: Wheat,
      color: 'carbs',
      bgClass: 'bg-carbs',
      textClass: 'text-carbs',
    },
    {
      label: 'Fats',
      value: nutrition.fats,
      previousValue: previousNutrition?.fats,
      dailyValue: DAILY_VALUES.fats,
      unit: 'g',
      icon: Droplet,
      color: 'fats',
      bgClass: 'bg-fats',
      textClass: 'text-fats',
    },
    {
      label: 'Calories',
      value: nutrition.calories,
      previousValue: previousNutrition?.calories,
      dailyValue: DAILY_VALUES.calories,
      unit: '',
      icon: Flame,
      color: 'calories',
      bgClass: 'bg-calories',
      textClass: 'text-calories',
    },
  ]

  return (
    <div className={cn('space-y-4', className)}>
      {items.map((item) => {
        const percentage = Math.min((item.value / item.dailyValue) * 100, 100)
        const diff =
          item.previousValue !== undefined
            ? item.value - item.previousValue
            : null

        return (
          <div key={item.label} className="space-y-1.5">
            {/* Label Row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <item.icon className={cn('h-4 w-4', item.textClass)} />
                <span className="text-sm font-medium text-foreground">
                  {item.label}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <AnimatedNumber
                  value={item.value}
                  className="text-sm font-semibold"
                />
                <span className="text-sm text-muted-foreground">
                  {item.unit}
                </span>

                {/* Difference Indicator */}
                <AnimatePresence>
                  {diff !== null && diff !== 0 && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className={cn(
                        'text-xs font-medium',
                        diff > 0 ? 'text-green-500' : 'text-red-500'
                      )}
                    >
                      {diff > 0 ? '+' : ''}
                      {Math.round(diff)}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
              <motion.div
                className={cn('h-full rounded-full', item.bgClass)}
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>

            {/* Daily Value */}
            {showDailyValue && (
              <p className="text-xs text-muted-foreground">
                {Math.round(percentage)}% of daily value
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}

// Animated number component
function AnimatedNumber({
  value,
  className,
}: {
  value: number
  className?: string
}) {
  return (
    <motion.span
      key={Math.round(value)}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={className}
    >
      {Math.round(value)}
    </motion.span>
  )
}

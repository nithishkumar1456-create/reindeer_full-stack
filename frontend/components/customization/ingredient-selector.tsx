'use client'

// ============================================
// Reindeer.com - Ingredient Selector
// Toggle controls for customizing ingredients
// ============================================

import { motion } from 'framer-motion'
import { Plus, Minus, Check } from 'lucide-react'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { useUIStore } from '@/lib/stores/ui-store'
import type { Ingredient, IngredientCustomization, IngredientCategory } from '@/types'
import { cn } from '@/lib/utils'
import { INGREDIENT_CATEGORIES } from '@/lib/constants'

interface IngredientSelectorProps {
  ingredients: Ingredient[]
  customizations: IngredientCustomization[]
  onToggle: (ingredient: Ingredient, action: 'add' | 'remove') => void
}

export function IngredientSelector({
  ingredients,
  customizations,
  onToggle,
}: IngredientSelectorProps) {
  const setCursorVariant = useUIStore((state) => state.setCursorVariant)

  // Group ingredients by category
  const groupedIngredients = ingredients.reduce(
    (acc, ingredient) => {
      const category = ingredient.category
      if (!acc[category]) {
        acc[category] = []
      }
      acc[category].push(ingredient)
      return acc
    },
    {} as Record<IngredientCategory, Ingredient[]>
  )

  // Check if ingredient is currently included
  const isIncluded = (ingredient: Ingredient): boolean => {
    const customization = customizations.find(
      (c) => c.ingredientId === ingredient.id
    )

    if (!customization) {
      return ingredient.isDefault
    }

    return customization.action === 'add'
  }

  return (
    <div className="space-y-6">
      {INGREDIENT_CATEGORIES.map((category) => {
        const categoryIngredients = groupedIngredients[category.id as IngredientCategory]
        if (!categoryIngredients || categoryIngredients.length === 0) return null

        return (
          <div key={category.id}>
            <h4 className="mb-3 text-sm font-medium text-muted-foreground">
              {category.label}
            </h4>
            <div className="space-y-2">
              {categoryIngredients.map((ingredient) => {
                const included = isIncluded(ingredient)
                const isModified =
                  customizations.some((c) => c.ingredientId === ingredient.id)

                return (
                  <motion.div
                    key={ingredient.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      'flex items-center justify-between rounded-lg border p-3 transition-colors',
                      included
                        ? 'border-primary/30 bg-primary/5'
                        : 'border-border bg-card'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {/* Status Indicator */}
                      <div
                        className={cn(
                          'flex h-6 w-6 items-center justify-center rounded-full',
                          included
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground'
                        )}
                      >
                        {included ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Minus className="h-3.5 w-3.5" />
                        )}
                      </div>

                      {/* Ingredient Info */}
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{ingredient.name}</span>
                          {isModified && (
                            <Badge variant="outline" className="text-xs">
                              Modified
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{ingredient.nutrition.calories} cal</span>
                          <span>|</span>
                          <span>{ingredient.nutrition.protein}g protein</span>
                          {ingredient.price > 0 && (
                            <>
                              <span>|</span>
                              <span className="text-primary">
                                +${ingredient.price.toFixed(2)}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Toggle */}
                    <Switch
                      checked={included}
                      onCheckedChange={(checked) =>
                        onToggle(ingredient, checked ? 'add' : 'remove')
                      }
                      disabled={ingredient.isDefault && !ingredient.isRemovable}
                      onMouseEnter={() => setCursorVariant('hover')}
                      onMouseLeave={() => setCursorVariant('default')}
                    />
                  </motion.div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}

'use client'

// ============================================
// Reindeer.com - Customization Panel
// Slide-in panel for customizing dishes
// ============================================

import { useState, useEffect, useMemo } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Minus, Plus, ShoppingBag } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { IngredientSelector } from './ingredient-selector'
import { NutritionDisplay } from '@/components/store/nutrition-display'
import { useUIStore } from '@/lib/stores/ui-store'
import { useCartStore } from '@/lib/stores/cart-store'
import type { IngredientCustomization, Nutrition, Ingredient } from '@/types'
import { toast } from 'sonner'

export function CustomizationPanel() {
  const {
    isCustomizationOpen,
    customizationDish,
    closeCustomization,
    setCursorVariant,
  } = useUIStore()
  const addItem = useCartStore((state) => state.addItem)

  const [quantity, setQuantity] = useState(1)
  const [customizations, setCustomizations] = useState<
    IngredientCustomization[]
  >([])
  const [specialInstructions, setSpecialInstructions] = useState('')

  // Reset state when dish changes
  useEffect(() => {
    if (customizationDish) {
      setQuantity(1)
      setCustomizations([])
      setSpecialInstructions('')
    }
  }, [customizationDish])

  // Calculate nutrition based on customizations
  const calculatedNutrition = useMemo(() => {
    if (!customizationDish) return null

    const base = { ...customizationDish.nutrition }

    customizations.forEach((customization) => {
      const ingredient = customizationDish.ingredients.find(
        (i) => i.id === customization.ingredientId
      )
      if (!ingredient) return

      const multiplier = customization.action === 'add' ? 1 : -1
      base.protein += ingredient.nutrition.protein * multiplier
      base.carbs += ingredient.nutrition.carbs * multiplier
      base.fats += ingredient.nutrition.fats * multiplier
      base.calories += ingredient.nutrition.calories * multiplier
    })

    return {
      protein: Math.max(0, base.protein),
      carbs: Math.max(0, base.carbs),
      fats: Math.max(0, base.fats),
      calories: Math.max(0, base.calories),
    } as Nutrition
  }, [customizationDish, customizations])

  // Calculate price based on customizations
  const calculatedPrice = useMemo(() => {
    if (!customizationDish) return 0

    let price = customizationDish.price

    customizations.forEach((customization) => {
      if (customization.action !== 'add') return
      const ingredient = customizationDish.ingredients.find(
        (i) => i.id === customization.ingredientId
      )
      if (ingredient) {
        price += ingredient.price
      }
    })

    return price
  }, [customizationDish, customizations])

  const handleIngredientToggle = (
    ingredient: Ingredient,
    action: 'add' | 'remove'
  ) => {
    setCustomizations((prev) => {
      // Remove any existing customization for this ingredient
      const filtered = prev.filter(
        (c) => c.ingredientId !== ingredient.id
      )

      // If toggling to default state, don't add customization
      if (
        (ingredient.isDefault && action === 'add') ||
        (!ingredient.isDefault && action === 'remove')
      ) {
        return filtered
      }

      // Add new customization
      return [...filtered, { ingredientId: ingredient.id, action }]
    })
  }

  const handleAddToCart = () => {
    if (!customizationDish) return

    addItem(
      customizationDish,
      quantity,
      customizations,
      specialInstructions || undefined
    )

    toast.success('Added to cart', {
      description: `${quantity}x ${customizationDish.name}`,
    })

    closeCustomization()
  }

  if (!customizationDish) return null

  return (
    <Sheet open={isCustomizationOpen} onOpenChange={closeCustomization}>
      <SheetContent
        side="right"
        className="flex w-full flex-col overflow-hidden p-0 sm:max-w-lg"
      >
        {/* Header Image */}
        <div className="relative h-48 w-full flex-shrink-0">
          <Image
            src={customizationDish.image}
            alt={customizationDish.name}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

          {/* Close Button */}
          <button
            onClick={closeCustomization}
            className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-colors hover:bg-background"
            onMouseEnter={() => setCursorVariant('hover')}
            onMouseLeave={() => setCursorVariant('default')}
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <SheetHeader className="text-left">
            <SheetTitle className="text-2xl">
              {customizationDish.name}
            </SheetTitle>
            <SheetDescription>{customizationDish.description}</SheetDescription>
          </SheetHeader>

          {/* Base Price */}
          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Base price</span>
            <span className="text-lg font-semibold">
              ${customizationDish.price.toFixed(2)}
            </span>
          </div>

          <Separator className="my-6" />

          {/* Ingredients */}
          {customizationDish.ingredients.length > 0 && (
            <div>
              <h3 className="mb-4 font-semibold">Customize Ingredients</h3>
              <IngredientSelector
                ingredients={customizationDish.ingredients}
                customizations={customizations}
                onToggle={handleIngredientToggle}
              />
            </div>
          )}

          <Separator className="my-6" />

          {/* Nutrition */}
          <div>
            <h3 className="mb-4 font-semibold">Nutrition Information</h3>
            {calculatedNutrition && (
              <NutritionDisplay
                nutrition={calculatedNutrition}
                previousNutrition={customizationDish.nutrition}
                showDailyValue={false}
              />
            )}
          </div>

          <Separator className="my-6" />

          {/* Special Instructions */}
          <div>
            <h3 className="mb-2 font-semibold">Special Instructions</h3>
            <Textarea
              placeholder="Any allergies or special requests?"
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              className="resize-none"
              rows={3}
            />
          </div>
        </div>

        {/* Footer */}
        <SheetFooter className="flex-shrink-0 border-t bg-card px-6 py-4">
          <div className="flex w-full flex-col gap-4">
            {/* Quantity Selector */}
            <div className="flex items-center justify-between">
              <span className="font-medium">Quantity</span>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon-sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-8 text-center font-semibold">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon-sm"
                  onClick={() => setQuantity(quantity + 1)}
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              size="lg"
              className="w-full gap-2"
              onClick={handleAddToCart}
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <ShoppingBag className="h-5 w-5" />
              Add to Cart - ${(calculatedPrice * quantity).toFixed(2)}
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

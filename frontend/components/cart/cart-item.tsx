'use client'

// ============================================
// Reindeer.com - Cart Item
// Individual item display in cart drawer
// ============================================

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/lib/stores/cart-store'
import { useUIStore } from '@/lib/stores/ui-store'
import type { CartItem as CartItemType } from '@/types'

interface CartItemProps {
  item: CartItemType
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore()
  const setCursorVariant = useUIStore((state) => state.setCursorVariant)

  // Get customization summary
  const customizationSummary = item.customizations
    .filter((c) => c.action === 'add')
    .map((c) => {
      const ingredient = item.dish.ingredients.find(
        (i) => i.id === c.ingredientId
      )
      return ingredient?.name
    })
    .filter(Boolean)
    .join(', ')

  const removedIngredients = item.customizations
    .filter((c) => c.action === 'remove')
    .map((c) => {
      const ingredient = item.dish.ingredients.find(
        (i) => i.id === c.ingredientId
      )
      return ingredient?.name
    })
    .filter(Boolean)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex gap-3 rounded-lg border bg-card p-3"
    >
      {/* Item Image */}
      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md">
        <Image
          src={item.dish.image}
          alt={item.dish.name}
          fill
          className="object-cover"
          sizes="80px"
        />
      </div>

      {/* Item Details */}
      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between">
          <div>
            <h4 className="font-medium leading-tight">{item.dish.name}</h4>
            <p className="text-sm font-semibold text-primary">
              ${item.unitPrice.toFixed(2)}
            </p>
          </div>

          {/* Remove Button */}
          <Button
            variant="ghost"
            size="icon-sm"
            className="h-7 w-7 text-muted-foreground hover:text-destructive"
            onClick={() => removeItem(item.id)}
            onMouseEnter={() => setCursorVariant('hover')}
            onMouseLeave={() => setCursorVariant('default')}
          >
            <Trash2 className="h-4 w-4" />
            <span className="sr-only">Remove item</span>
          </Button>
        </div>

        {/* Customizations */}
        {(customizationSummary || removedIngredients.length > 0) && (
          <div className="mt-1 space-y-0.5 text-xs text-muted-foreground">
            {customizationSummary && <p>+ {customizationSummary}</p>}
            {removedIngredients.length > 0 && (
              <p className="text-destructive/70">
                No {removedIngredients.join(', ')}
              </p>
            )}
          </div>
        )}

        {/* Special Instructions */}
        {item.specialInstructions && (
          <p className="mt-1 text-xs italic text-muted-foreground">
            Note: {item.specialInstructions}
          </p>
        )}

        {/* Quantity Controls & Total */}
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon-sm"
              className="h-7 w-7"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="w-6 text-center text-sm font-medium">
              {item.quantity}
            </span>
            <Button
              variant="outline"
              size="icon-sm"
              className="h-7 w-7"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              onMouseEnter={() => setCursorVariant('hover')}
              onMouseLeave={() => setCursorVariant('default')}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>

          <span className="font-semibold">${item.totalPrice.toFixed(2)}</span>
        </div>
      </div>
    </motion.div>
  )
}

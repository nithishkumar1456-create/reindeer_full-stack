'use client'

// ============================================
// Reindeer.com - Cart Drawer
// Slide-in drawer showing cart contents
// ============================================

import { useMemo } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, ArrowRight, Trash2 } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { CartItem } from './cart-item'
import { CartSummary } from './cart-summary'
import { NutritionBadges } from '@/components/store/nutrition-badges'
import { useUIStore } from '@/lib/stores/ui-store'
import {
  useCartStore,
  selectCartItems,
  selectCartSubtotal,
  selectCartTax,
  selectCartTotal,
} from '@/lib/stores/cart-store'
import type { Nutrition } from '@/types'

export function CartDrawer() {
  const { isCartOpen, closeCart, setCursorVariant } = useUIStore()
  const items = useCartStore(selectCartItems)
  const subtotal = useCartStore(selectCartSubtotal)
  const tax = useCartStore(selectCartTax)
  const deliveryFee = useCartStore((state) => state.deliveryFee)
  const total = useCartStore(selectCartTotal)
  const clearCart = useCartStore((state) => state.clearCart)

  // Calculate nutrition with useMemo to avoid infinite loops
  const nutrition = useMemo<Nutrition>(() => {
    return items.reduce(
      (total, item) => ({
        protein: total.protein + item.totalNutrition.protein * item.quantity,
        carbs: total.carbs + item.totalNutrition.carbs * item.quantity,
        fats: total.fats + item.totalNutrition.fats * item.quantity,
        calories: total.calories + item.totalNutrition.calories * item.quantity,
      }),
      { protein: 0, carbs: 0, fats: 0, calories: 0 }
    )
  }, [items])

  const isEmpty = items.length === 0

  return (
    <Sheet open={isCartOpen} onOpenChange={closeCart}>
      <SheetContent
        side="right"
        className="flex w-full flex-col p-0 sm:max-w-md"
      >
        <SheetHeader className="px-6 pt-6">
          <div className="flex items-center justify-between">
            <SheetTitle className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5" />
              Your Cart
            </SheetTitle>
            {!isEmpty && (
              <Button
                variant="ghost"
                size="sm"
                className="text-destructive hover:text-destructive"
                onClick={clearCart}
                onMouseEnter={() => setCursorVariant('hover')}
                onMouseLeave={() => setCursorVariant('default')}
              >
                <Trash2 className="mr-1 h-4 w-4" />
                Clear
              </Button>
            )}
          </div>
          <SheetDescription>
            {isEmpty
              ? 'Your cart is empty'
              : `${items.length} item${items.length > 1 ? 's' : ''} in your cart`}
          </SheetDescription>
        </SheetHeader>

        {isEmpty ? (
          <EmptyCart closeCart={closeCart} />
        ) : (
          <>
            {/* Cart Items */}
            <ScrollArea className="flex-1 px-6 py-4">
              <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {items.map((item) => (
                    <CartItem key={item.id} item={item} />
                  ))}
                </AnimatePresence>
              </div>

              {/* Nutrition Summary */}
              <div className="mt-6">
                <h4 className="mb-2 text-sm font-medium text-muted-foreground">
                  Total Nutrition
                </h4>
                <NutritionBadges nutrition={nutrition} animated />
              </div>
            </ScrollArea>

            {/* Footer with Summary */}
            <SheetFooter className="flex-shrink-0 border-t bg-card px-6 py-4">
              <div className="w-full space-y-4">
                <CartSummary
                  subtotal={subtotal}
                  tax={tax}
                  deliveryFee={deliveryFee}
                  total={total}
                />

                <Button
                  size="lg"
                  className="w-full gap-2"
                  asChild
                  onMouseEnter={() => setCursorVariant('hover')}
                  onMouseLeave={() => setCursorVariant('default')}
                >
                  <Link href="/checkout" onClick={closeCart}>
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

function EmptyCart({ closeCart }: { closeCart: () => void }) {
  const setCursorVariant = useUIStore((state) => state.setCursorVariant)

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted"
      >
        <ShoppingBag className="h-10 w-10 text-muted-foreground" />
      </motion.div>

      <h3 className="text-lg font-semibold">Your cart is empty</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Explore our restaurants and add delicious meals to your cart.
      </p>

      <Button
        className="mt-6"
        asChild
        onMouseEnter={() => setCursorVariant('hover')}
        onMouseLeave={() => setCursorVariant('default')}
      >
        <Link href="/" onClick={closeCart}>
          Browse Restaurants
        </Link>
      </Button>
    </div>
  )
}

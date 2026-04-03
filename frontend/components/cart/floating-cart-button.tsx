'use client'

// ============================================
// Reindeer.com - Floating Cart Button
// Mobile-only floating button to open the cart
// ============================================

import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import { useUIStore } from '@/lib/stores/ui-store'
import { useCartStore, selectCartItemCount, selectCartTotal } from '@/lib/stores/cart-store'
import { cn } from '@/lib/utils'

export function FloatingCartButton() {
  const { openCart, setCursorVariant, isCartOpen } = useUIStore()
  const itemCount = useCartStore(selectCartItemCount)
  const total = useCartStore(selectCartTotal)

  // Only show if cart is not empty and cart drawer is closed
  const isVisible = itemCount > 0 && !isCartOpen

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-0 right-0 z-40 flex justify-center px-4 md:hidden"
        >
          <button
            onClick={openCart}
            onMouseEnter={() => setCursorVariant('hover')}
            onMouseLeave={() => setCursorVariant('default')}
            className={cn(
              "flex h-14 w-full max-w-md items-center justify-between rounded-full px-6 shadow-2xl transition-transform active:scale-95",
              "bg-primary text-primary-foreground glow-primary"
            )}
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <ShoppingBag className="h-6 w-6" />
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                  {itemCount}
                </span>
              </div>
              <span className="font-semibold">View Cart</span>
            </div>
            <span className="text-lg font-bold">${total.toFixed(2)}</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

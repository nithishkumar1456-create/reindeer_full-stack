'use client'

// ============================================
// Reindeer.com - Cart Summary
// Price breakdown display
// ============================================

import { Separator } from '@/components/ui/separator'

interface CartSummaryProps {
  subtotal: number
  tax: number
  deliveryFee: number
  total: number
}

export function CartSummary({
  subtotal,
  tax,
  deliveryFee,
  total,
}: CartSummaryProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>

      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Tax</span>
        <span>${tax.toFixed(2)}</span>
      </div>

      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Delivery</span>
        <span>
          {deliveryFee === 0 ? (
            <span className="text-primary">Free</span>
          ) : (
            `$${deliveryFee.toFixed(2)}`
          )}
        </span>
      </div>

      <Separator className="my-2" />

      <div className="flex justify-between font-semibold">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
    </div>
  )
}

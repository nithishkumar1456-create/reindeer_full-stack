// ============================================
// Reindeer.com - Cart Store (Zustand)
// Manages shopping cart state with nutrition tracking
// ============================================

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  CartItem,
  Dish,
  Nutrition,
  IngredientCustomization,
} from '@/types'

// ============================================
// Helper Functions
// ============================================

function calculateItemNutrition(
  dish: Dish,
  customizations: IngredientCustomization[]
): Nutrition {
  // Start with base nutrition
  const nutrition = { ...dish.nutrition }

  // Apply customizations
  for (const customization of customizations) {
    const ingredient = dish.ingredients.find(
      (i) => i.id === customization.ingredientId
    )
    if (!ingredient) continue

    const multiplier = customization.action === 'add' ? 1 : -1

    nutrition.protein += ingredient.nutrition.protein * multiplier
    nutrition.carbs += ingredient.nutrition.carbs * multiplier
    nutrition.fats += ingredient.nutrition.fats * multiplier
    nutrition.calories += ingredient.nutrition.calories * multiplier
  }

  // Ensure no negative values
  return {
    protein: Math.max(0, nutrition.protein),
    carbs: Math.max(0, nutrition.carbs),
    fats: Math.max(0, nutrition.fats),
    calories: Math.max(0, nutrition.calories),
  }
}

function calculateItemPrice(
  dish: Dish,
  customizations: IngredientCustomization[]
): number {
  let price = dish.price

  for (const customization of customizations) {
    if (customization.action !== 'add') continue
    const ingredient = dish.ingredients.find(
      (i) => i.id === customization.ingredientId
    )
    if (ingredient) {
      price += ingredient.price
    }
  }

  return price
}

function calculateTotalNutrition(items: CartItem[]): Nutrition {
  return items.reduce(
    (total, item) => ({
      protein: total.protein + item.totalNutrition.protein * item.quantity,
      carbs: total.carbs + item.totalNutrition.carbs * item.quantity,
      fats: total.fats + item.totalNutrition.fats * item.quantity,
      calories: total.calories + item.totalNutrition.calories * item.quantity,
    }),
    { protein: 0, carbs: 0, fats: 0, calories: 0 }
  )
}

function generateCartItemId(): string {
  return `cart_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// ============================================
// Types
// ============================================

interface CartState {
  items: CartItem[]
  storeId: string | null
  deliveryFee: number

  // Computed getters
  subtotal: number
  tax: number
  total: number
  totalNutrition: Nutrition
  itemCount: number

  // Actions
  addItem: (
    dish: Dish,
    quantity?: number,
    customizations?: IngredientCustomization[],
    specialInstructions?: string
  ) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  updateCustomizations: (
    itemId: string,
    customizations: IngredientCustomization[]
  ) => void
  clearCart: () => void
  setDeliveryFee: (fee: number) => void
}

// ============================================
// Store
// ============================================

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      storeId: null,
      deliveryFee: 0,

      // Computed values (calculated on each access)
      get subtotal() {
        return get().items.reduce((sum, item) => sum + item.totalPrice, 0)
      },

      get tax() {
        return get().subtotal * 0.0825 // 8.25% tax
      },

      get total() {
        return get().subtotal + get().tax + get().deliveryFee
      },

      get totalNutrition() {
        return calculateTotalNutrition(get().items)
      },

      get itemCount() {
        return get().items.reduce((count, item) => count + item.quantity, 0)
      },

      addItem: (
        dish: Dish,
        quantity: number = 1,
        customizations: IngredientCustomization[] = [],
        specialInstructions?: string
      ) => {
        const state = get()

        // Check if cart has items from a different store
        if (state.storeId && state.storeId !== dish.storeId) {
          // Clear cart if switching stores
          set({ items: [], storeId: dish.storeId })
        }

        const totalNutrition = calculateItemNutrition(dish, customizations)
        const unitPrice = calculateItemPrice(dish, customizations)

        const newItem: CartItem = {
          id: generateCartItemId(),
          dish,
          quantity,
          customizations,
          totalNutrition,
          unitPrice,
          totalPrice: unitPrice * quantity,
          specialInstructions,
        }

        set((state) => ({
          items: [...state.items, newItem],
          storeId: dish.storeId,
        }))
      },

      removeItem: (itemId: string) => {
        set((state) => {
          const newItems = state.items.filter((item) => item.id !== itemId)
          return {
            items: newItems,
            storeId: newItems.length === 0 ? null : state.storeId,
          }
        })
      },

      updateQuantity: (itemId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(itemId)
          return
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.id === itemId
              ? {
                  ...item,
                  quantity,
                  totalPrice: item.unitPrice * quantity,
                }
              : item
          ),
        }))
      },

      updateCustomizations: (
        itemId: string,
        customizations: IngredientCustomization[]
      ) => {
        set((state) => ({
          items: state.items.map((item) => {
            if (item.id !== itemId) return item

            const totalNutrition = calculateItemNutrition(
              item.dish,
              customizations
            )
            const unitPrice = calculateItemPrice(item.dish, customizations)

            return {
              ...item,
              customizations,
              totalNutrition,
              unitPrice,
              totalPrice: unitPrice * item.quantity,
            }
          }),
        }))
      },

      clearCart: () => {
        set({
          items: [],
          storeId: null,
          deliveryFee: 0,
        })
      },

      setDeliveryFee: (fee: number) => {
        set({ deliveryFee: fee })
      },
    }),
    {
      name: 'reindeer-cart',
      partialize: (state) => ({
        items: state.items,
        storeId: state.storeId,
        deliveryFee: state.deliveryFee,
      }),
    }
  )
)

// ============================================
// Selectors (for performance optimization)
// ============================================

export const selectCartItems = (state: CartState) => state.items
export const selectCartItemCount = (state: CartState) =>
  state.items.reduce((count, item) => count + item.quantity, 0)
export const selectCartSubtotal = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.totalPrice, 0)
export const selectCartTax = (state: CartState) =>
  selectCartSubtotal(state) * 0.0825
export const selectCartTotal = (state: CartState) =>
  selectCartSubtotal(state) + selectCartTax(state) + state.deliveryFee
export const selectCartNutrition = (state: CartState) =>
  calculateTotalNutrition(state.items)

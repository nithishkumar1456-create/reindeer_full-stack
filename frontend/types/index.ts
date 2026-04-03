// ============================================
// Reindeer.com - Type Definitions
// Production-ready types for Django backend integration
// ============================================

// ============================================
// Nutrition Types
// ============================================

export interface Nutrition {
  protein: number // grams
  carbs: number // grams
  fats: number // grams
  calories: number // kcal
  fiber?: number // grams (optional)
  sodium?: number // mg (optional)
}

// ============================================
// Ingredient Types
// ============================================

export interface Ingredient {
  id: string
  name: string
  category: IngredientCategory
  nutrition: Nutrition
  price: number // additional price if selected
  isDefault: boolean // included by default
  isRemovable: boolean // can be removed
  image?: string
}

export type IngredientCategory =
  | 'protein'
  | 'cheese'
  | 'vegetables'
  | 'sauce'
  | 'extras'
  | 'bread'

export interface IngredientCustomization {
  ingredientId: string
  action: 'add' | 'remove'
}

// ============================================
// Dish Types
// ============================================

export interface Dish {
  id: string
  storeId: string
  name: string
  description: string
  price: number
  image: string
  nutrition: Nutrition // base nutrition without customizations
  ingredients: Ingredient[]
  category: DishCategory
  isPopular?: boolean
  isVegetarian?: boolean
  isVegan?: boolean
  isGlutenFree?: boolean
  preparationTime?: number // minutes
  rating?: number
  reviewCount?: number
}

export type DishCategory =
  | 'appetizers'
  | 'mains'
  | 'sides'
  | 'desserts'
  | 'beverages'
  | 'specials'

// ============================================
// Store Types
// ============================================

export interface Store {
  id: string
  name: string
  description: string
  image: string
  logo?: string
  rating: number
  reviewCount: number
  deliveryTime: string // e.g., "25-35 min"
  deliveryFee: number
  minimumOrder: number
  address: string
  cuisine: string[]
  isOpen: boolean
  openingHours?: {
    open: string // "09:00"
    close: string // "22:00"
  }
}

// ============================================
// Cart Types
// ============================================

export interface CartItem {
  id: string // unique cart item id
  dish: Dish
  quantity: number
  customizations: IngredientCustomization[]
  totalNutrition: Nutrition // calculated with customizations
  unitPrice: number // price per item with customizations
  totalPrice: number // unitPrice * quantity
  specialInstructions?: string
}

export interface Cart {
  items: CartItem[]
  storeId: string | null // cart is tied to a single store
  subtotal: number
  deliveryFee: number
  tax: number
  total: number
  totalNutrition: Nutrition
  itemCount: number
}

// ============================================
// User & Auth Types
// ============================================

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  avatar?: string
  addresses: Address[]
  defaultAddressId?: string
  createdAt: string
  updatedAt: string
}

export interface Address {
  id: string
  label: string // "Home", "Work", etc.
  street: string
  apartment?: string
  city: string
  state: string
  zipCode: string
  country: string
  isDefault: boolean
  coordinates?: {
    lat: number
    lng: number
  }
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  expiresAt: number // timestamp
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
  firstName: string
  lastName: string
  phone?: string
}

// ============================================
// Order Types
// ============================================

export interface Order {
  id: string
  userId: string
  storeId: string
  store: Store
  items: OrderItem[]
  status: OrderStatus
  subtotal: number
  deliveryFee: number
  tax: number
  total: number
  deliveryAddress: Address
  paymentMethod: PaymentMethod
  specialInstructions?: string
  estimatedDelivery: string
  createdAt: string
  updatedAt: string
}

export interface OrderItem {
  dish: Dish
  quantity: number
  customizations: IngredientCustomization[]
  unitPrice: number
  totalPrice: number
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'

export interface PaymentMethod {
  id: string
  type: 'card' | 'cash'
  last4?: string
  brand?: string
}

// ============================================
// API Response Types
// ============================================

export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  page: number
  pageSize: number
  totalPages: number
  totalItems: number
}

export interface ApiError {
  message: string
  code: string
  field?: string
  details?: Record<string, string[]>
}

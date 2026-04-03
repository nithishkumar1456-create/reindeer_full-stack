// ============================================
// Reindeer.com - Application Constants
// ============================================

export const APP_NAME = 'Reindeer'
export const APP_TAGLINE = 'Mindful Eating, Delivered'
export const APP_DESCRIPTION =
  'Fresh, healthy food delivered to your door with real-time nutrition tracking.'

// ============================================
// Nutrition Daily Values (based on 2000 calorie diet)
// ============================================

export const DAILY_VALUES = {
  calories: 2000,
  protein: 50, // grams
  carbs: 300, // grams
  fats: 65, // grams
  fiber: 25, // grams
  sodium: 2300, // mg
} as const

// ============================================
// Nutrition Color Thresholds
// ============================================

export const NUTRITION_THRESHOLDS = {
  protein: { low: 10, medium: 20 }, // grams per serving
  carbs: { low: 15, medium: 30 },
  fats: { low: 5, medium: 15 },
  calories: { low: 200, medium: 400 },
} as const

// ============================================
// Animation Durations
// ============================================

export const ANIMATION = {
  fast: 0.15,
  normal: 0.3,
  slow: 0.5,
  page: 0.4,
} as const

// ============================================
// Breakpoints (matching Tailwind)
// ============================================

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const

// ============================================
// Tax Rate
// ============================================

export const TAX_RATE = 0.0825 // 8.25%

// ============================================
// Ingredient Categories
// ============================================

export const INGREDIENT_CATEGORIES = [
  { id: 'protein', label: 'Proteins' },
  { id: 'cheese', label: 'Cheese' },
  { id: 'vegetables', label: 'Vegetables' },
  { id: 'sauce', label: 'Sauces' },
  { id: 'extras', label: 'Extras' },
  { id: 'bread', label: 'Bread' },
] as const

// ============================================
// Order Status Labels
// ============================================

export const ORDER_STATUS_LABELS = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  ready: 'Ready for Pickup',
  out_for_delivery: 'Out for Delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
} as const

export const ORDER_STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-blue-100 text-blue-800',
  preparing: 'bg-orange-100 text-orange-800',
  ready: 'bg-green-100 text-green-800',
  out_for_delivery: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
} as const

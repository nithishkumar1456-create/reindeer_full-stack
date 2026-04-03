// ============================================
// Reindeer.com - Mock Dish Data
// ============================================

import type { Dish, Ingredient } from '@/types'

// ============================================
// Shared Ingredients
// ============================================

const commonIngredients: Record<string, Ingredient> = {
  // Proteins
  chicken: {
    id: 'ing-chicken',
    name: 'Grilled Chicken',
    category: 'protein',
    nutrition: { protein: 25, carbs: 0, fats: 3, calories: 128 },
    price: 3.0,
    isDefault: false,
    isRemovable: true,
  },
  salmon: {
    id: 'ing-salmon',
    name: 'Fresh Salmon',
    category: 'protein',
    nutrition: { protein: 22, carbs: 0, fats: 12, calories: 200 },
    price: 4.5,
    isDefault: false,
    isRemovable: true,
  },
  tofu: {
    id: 'ing-tofu',
    name: 'Crispy Tofu',
    category: 'protein',
    nutrition: { protein: 15, carbs: 3, fats: 8, calories: 145 },
    price: 2.0,
    isDefault: false,
    isRemovable: true,
  },
  shrimp: {
    id: 'ing-shrimp',
    name: 'Jumbo Shrimp',
    category: 'protein',
    nutrition: { protein: 20, carbs: 1, fats: 1, calories: 99 },
    price: 5.0,
    isDefault: false,
    isRemovable: true,
  },

  // Cheese
  feta: {
    id: 'ing-feta',
    name: 'Feta Cheese',
    category: 'cheese',
    nutrition: { protein: 4, carbs: 1, fats: 6, calories: 74 },
    price: 1.5,
    isDefault: false,
    isRemovable: true,
  },
  parmesan: {
    id: 'ing-parmesan',
    name: 'Parmesan',
    category: 'cheese',
    nutrition: { protein: 10, carbs: 1, fats: 7, calories: 110 },
    price: 1.5,
    isDefault: false,
    isRemovable: true,
  },

  // Vegetables
  avocado: {
    id: 'ing-avocado',
    name: 'Fresh Avocado',
    category: 'vegetables',
    nutrition: { protein: 2, carbs: 9, fats: 15, calories: 160 },
    price: 2.0,
    isDefault: false,
    isRemovable: true,
  },
  kale: {
    id: 'ing-kale',
    name: 'Organic Kale',
    category: 'vegetables',
    nutrition: { protein: 2, carbs: 6, fats: 0, calories: 33 },
    price: 0,
    isDefault: true,
    isRemovable: true,
  },
  spinach: {
    id: 'ing-spinach',
    name: 'Baby Spinach',
    category: 'vegetables',
    nutrition: { protein: 1, carbs: 1, fats: 0, calories: 7 },
    price: 0,
    isDefault: true,
    isRemovable: true,
  },
  cucumber: {
    id: 'ing-cucumber',
    name: 'Fresh Cucumber',
    category: 'vegetables',
    nutrition: { protein: 0, carbs: 2, fats: 0, calories: 8 },
    price: 0,
    isDefault: true,
    isRemovable: true,
  },
  tomatoes: {
    id: 'ing-tomatoes',
    name: 'Cherry Tomatoes',
    category: 'vegetables',
    nutrition: { protein: 1, carbs: 4, fats: 0, calories: 18 },
    price: 0,
    isDefault: true,
    isRemovable: true,
  },
  edamame: {
    id: 'ing-edamame',
    name: 'Edamame',
    category: 'vegetables',
    nutrition: { protein: 11, carbs: 9, fats: 5, calories: 120 },
    price: 1.0,
    isDefault: false,
    isRemovable: true,
  },

  // Sauces
  tahini: {
    id: 'ing-tahini',
    name: 'Tahini Dressing',
    category: 'sauce',
    nutrition: { protein: 3, carbs: 3, fats: 8, calories: 89 },
    price: 0,
    isDefault: true,
    isRemovable: true,
  },
  spicyMayo: {
    id: 'ing-spicy-mayo',
    name: 'Spicy Mayo',
    category: 'sauce',
    nutrition: { protein: 0, carbs: 1, fats: 11, calories: 100 },
    price: 0.5,
    isDefault: false,
    isRemovable: true,
  },
  ponzu: {
    id: 'ing-ponzu',
    name: 'Ponzu Sauce',
    category: 'sauce',
    nutrition: { protein: 1, carbs: 4, fats: 0, calories: 15 },
    price: 0,
    isDefault: false,
    isRemovable: true,
  },
  balsamic: {
    id: 'ing-balsamic',
    name: 'Balsamic Glaze',
    category: 'sauce',
    nutrition: { protein: 0, carbs: 6, fats: 0, calories: 30 },
    price: 0,
    isDefault: false,
    isRemovable: true,
  },

  // Extras
  quinoa: {
    id: 'ing-quinoa',
    name: 'Fluffy Quinoa',
    category: 'extras',
    nutrition: { protein: 8, carbs: 39, fats: 4, calories: 222 },
    price: 1.5,
    isDefault: false,
    isRemovable: true,
  },
  brownRice: {
    id: 'ing-brown-rice',
    name: 'Brown Rice',
    category: 'extras',
    nutrition: { protein: 5, carbs: 45, fats: 2, calories: 218 },
    price: 1.0,
    isDefault: false,
    isRemovable: true,
  },
  sesameSeeds: {
    id: 'ing-sesame',
    name: 'Sesame Seeds',
    category: 'extras',
    nutrition: { protein: 2, carbs: 2, fats: 4, calories: 52 },
    price: 0,
    isDefault: true,
    isRemovable: true,
  },
}

// ============================================
// Green Garden Kitchen Dishes
// ============================================

const greenGardenDishes: Dish[] = [
  {
    id: 'dish-gg-1',
    storeId: 'store-green-garden',
    name: 'Harvest Bowl',
    description:
      'A nourishing bowl of mixed greens, roasted vegetables, quinoa, and tahini dressing.',
    price: 14.99,
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop',
    nutrition: { protein: 12, carbs: 45, fats: 18, calories: 420 },
    ingredients: [
      commonIngredients.kale,
      commonIngredients.spinach,
      commonIngredients.quinoa,
      commonIngredients.avocado,
      commonIngredients.tahini,
      commonIngredients.chicken,
      commonIngredients.tofu,
      commonIngredients.feta,
    ],
    category: 'mains',
    isPopular: true,
    isVegetarian: true,
    preparationTime: 10,
    rating: 4.9,
    reviewCount: 128,
  },
  {
    id: 'dish-gg-2',
    storeId: 'store-green-garden',
    name: 'Mediterranean Salad',
    description:
      'Crisp romaine, cucumber, tomatoes, olives, feta cheese with lemon herb vinaigrette.',
    price: 12.99,
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&h=400&fit=crop',
    nutrition: { protein: 8, carbs: 18, fats: 22, calories: 310 },
    ingredients: [
      commonIngredients.spinach,
      commonIngredients.cucumber,
      commonIngredients.tomatoes,
      commonIngredients.feta,
      commonIngredients.balsamic,
      commonIngredients.chicken,
      commonIngredients.avocado,
    ],
    category: 'mains',
    isVegetarian: true,
    preparationTime: 8,
    rating: 4.7,
    reviewCount: 89,
  },
  {
    id: 'dish-gg-3',
    storeId: 'store-green-garden',
    name: 'Power Greens Smoothie Bowl',
    description:
      'Blended kale, spinach, banana, and almond milk topped with granola and fresh berries.',
    price: 11.99,
    image:
      'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&h=400&fit=crop',
    nutrition: { protein: 10, carbs: 52, fats: 8, calories: 340 },
    ingredients: [commonIngredients.kale, commonIngredients.spinach],
    category: 'mains',
    isVegan: true,
    isVegetarian: true,
    preparationTime: 5,
    rating: 4.8,
    reviewCount: 67,
  },
  {
    id: 'dish-gg-4',
    storeId: 'store-green-garden',
    name: 'Grilled Chicken Caesar',
    description:
      'Classic caesar with grilled free-range chicken, parmesan crisps, and house-made dressing.',
    price: 15.99,
    image:
      'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=600&h=400&fit=crop',
    nutrition: { protein: 35, carbs: 15, fats: 24, calories: 420 },
    ingredients: [
      commonIngredients.spinach,
      commonIngredients.chicken,
      commonIngredients.parmesan,
      commonIngredients.avocado,
    ],
    category: 'mains',
    isPopular: true,
    preparationTime: 12,
    rating: 4.9,
    reviewCount: 156,
  },
]

// ============================================
// Zen Bowls Dishes
// ============================================

const zenBowlsDishes: Dish[] = [
  {
    id: 'dish-zb-1',
    storeId: 'store-zen-bowls',
    name: 'Salmon Poke Bowl',
    description:
      'Fresh Atlantic salmon over sushi rice with avocado, edamame, cucumber, and spicy mayo.',
    price: 18.99,
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop',
    nutrition: { protein: 32, carbs: 48, fats: 18, calories: 520 },
    ingredients: [
      commonIngredients.salmon,
      commonIngredients.avocado,
      commonIngredients.edamame,
      commonIngredients.cucumber,
      commonIngredients.spicyMayo,
      commonIngredients.sesameSeeds,
      commonIngredients.brownRice,
      commonIngredients.ponzu,
    ],
    category: 'mains',
    isPopular: true,
    preparationTime: 10,
    rating: 4.9,
    reviewCount: 234,
  },
  {
    id: 'dish-zb-2',
    storeId: 'store-zen-bowls',
    name: 'Spicy Tuna Bowl',
    description:
      'Sushi-grade ahi tuna with sriracha, crispy onions, and wasabi mayo over mixed greens.',
    price: 17.99,
    image:
      'https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=600&h=400&fit=crop',
    nutrition: { protein: 28, carbs: 35, fats: 14, calories: 410 },
    ingredients: [
      commonIngredients.spinach,
      commonIngredients.cucumber,
      commonIngredients.edamame,
      commonIngredients.spicyMayo,
      commonIngredients.sesameSeeds,
      commonIngredients.avocado,
    ],
    category: 'mains',
    isPopular: true,
    preparationTime: 8,
    rating: 4.8,
    reviewCount: 189,
  },
  {
    id: 'dish-zb-3',
    storeId: 'store-zen-bowls',
    name: 'Tofu Zen Bowl',
    description:
      'Crispy teriyaki tofu with brown rice, seaweed salad, and house ponzu.',
    price: 14.99,
    image:
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&h=400&fit=crop',
    nutrition: { protein: 18, carbs: 52, fats: 12, calories: 380 },
    ingredients: [
      commonIngredients.tofu,
      commonIngredients.brownRice,
      commonIngredients.edamame,
      commonIngredients.cucumber,
      commonIngredients.ponzu,
      commonIngredients.sesameSeeds,
    ],
    category: 'mains',
    isVegan: true,
    isVegetarian: true,
    preparationTime: 10,
    rating: 4.7,
    reviewCount: 98,
  },
  {
    id: 'dish-zb-4',
    storeId: 'store-zen-bowls',
    name: 'Shrimp Tempura Bowl',
    description:
      'Crispy shrimp tempura over jasmine rice with pickled vegetables and eel sauce.',
    price: 19.99,
    image:
      'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=400&fit=crop',
    nutrition: { protein: 26, carbs: 58, fats: 16, calories: 480 },
    ingredients: [
      commonIngredients.shrimp,
      commonIngredients.cucumber,
      commonIngredients.edamame,
      commonIngredients.sesameSeeds,
      commonIngredients.spicyMayo,
    ],
    category: 'mains',
    preparationTime: 15,
    rating: 4.8,
    reviewCount: 145,
  },
]

// ============================================
// Nourish Cafe Dishes
// ============================================

const nourishCafeDishes: Dish[] = [
  {
    id: 'dish-nc-1',
    storeId: 'store-nourish-cafe',
    name: 'Buddha Bowl',
    description:
      'Roasted sweet potato, chickpeas, tahini, mixed greens, and pickled red onion.',
    price: 13.99,
    image:
      'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=600&h=400&fit=crop',
    nutrition: { protein: 14, carbs: 58, fats: 16, calories: 440 },
    ingredients: [
      commonIngredients.spinach,
      commonIngredients.kale,
      commonIngredients.tahini,
      commonIngredients.avocado,
      commonIngredients.quinoa,
    ],
    category: 'mains',
    isPopular: true,
    isVegan: true,
    isVegetarian: true,
    preparationTime: 12,
    rating: 4.8,
    reviewCount: 167,
  },
  {
    id: 'dish-nc-2',
    storeId: 'store-nourish-cafe',
    name: 'Avocado Toast Deluxe',
    description:
      'Sourdough toast with smashed avocado, cherry tomatoes, microgreens, and everything seasoning.',
    price: 11.99,
    image:
      'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=600&h=400&fit=crop',
    nutrition: { protein: 8, carbs: 32, fats: 22, calories: 360 },
    ingredients: [
      commonIngredients.avocado,
      commonIngredients.tomatoes,
      commonIngredients.feta,
    ],
    category: 'mains',
    isVegetarian: true,
    preparationTime: 8,
    rating: 4.6,
    reviewCount: 134,
  },
  {
    id: 'dish-nc-3',
    storeId: 'store-nourish-cafe',
    name: 'Mushroom Grain Bowl',
    description:
      'Sautéed wild mushrooms, farro, roasted garlic, and herb pesto.',
    price: 14.99,
    image:
      'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=600&h=400&fit=crop',
    nutrition: { protein: 12, carbs: 48, fats: 14, calories: 380 },
    ingredients: [
      commonIngredients.spinach,
      commonIngredients.quinoa,
      commonIngredients.parmesan,
    ],
    category: 'mains',
    isVegan: true,
    isVegetarian: true,
    preparationTime: 15,
    rating: 4.7,
    reviewCount: 89,
  },
]

// ============================================
// Protein Power House Dishes
// ============================================

const proteinPowerDishes: Dish[] = [
  {
    id: 'dish-pp-1',
    storeId: 'store-protein-power',
    name: 'Muscle Builder Bowl',
    description:
      'Double grilled chicken, brown rice, broccoli, and sweet potato with house protein sauce.',
    price: 17.99,
    image:
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=400&fit=crop',
    nutrition: { protein: 52, carbs: 48, fats: 12, calories: 520 },
    ingredients: [
      commonIngredients.chicken,
      commonIngredients.brownRice,
      commonIngredients.spinach,
      commonIngredients.avocado,
    ],
    category: 'mains',
    isPopular: true,
    preparationTime: 12,
    rating: 4.9,
    reviewCount: 112,
  },
  {
    id: 'dish-pp-2',
    storeId: 'store-protein-power',
    name: 'Salmon Power Plate',
    description:
      'Grilled salmon fillet, quinoa, asparagus, and lemon dill sauce.',
    price: 21.99,
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&h=400&fit=crop',
    nutrition: { protein: 45, carbs: 35, fats: 22, calories: 540 },
    ingredients: [
      commonIngredients.salmon,
      commonIngredients.quinoa,
      commonIngredients.spinach,
      commonIngredients.avocado,
    ],
    category: 'mains',
    isPopular: true,
    preparationTime: 15,
    rating: 4.8,
    reviewCount: 87,
  },
  {
    id: 'dish-pp-3',
    storeId: 'store-protein-power',
    name: 'Shrimp & Greens',
    description:
      'Garlic butter shrimp over mixed greens with quinoa and citrus vinaigrette.',
    price: 18.99,
    image:
      'https://images.unsplash.com/photo-1551248429-40975aa4de74?w=600&h=400&fit=crop',
    nutrition: { protein: 38, carbs: 28, fats: 16, calories: 420 },
    ingredients: [
      commonIngredients.shrimp,
      commonIngredients.spinach,
      commonIngredients.quinoa,
      commonIngredients.avocado,
      commonIngredients.edamame,
    ],
    category: 'mains',
    preparationTime: 12,
    rating: 4.7,
    reviewCount: 65,
  },
]

// ============================================
// Exports
// ============================================

export const mockDishes: Dish[] = [
  ...greenGardenDishes,
  ...zenBowlsDishes,
  ...nourishCafeDishes,
  ...proteinPowerDishes,
]

export function getDishesByStoreId(storeId: string): Dish[] {
  return mockDishes.filter((dish) => dish.storeId === storeId)
}

export function getDishById(id: string): Dish | undefined {
  return mockDishes.find((dish) => dish.id === id)
}

export function getPopularDishes(): Dish[] {
  return mockDishes.filter((dish) => dish.isPopular)
}

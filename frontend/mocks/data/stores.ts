// ============================================
// Reindeer.com - Mock Store Data
// ============================================

import type { Store } from '@/types'

export const mockStores: Store[] = [
  {
    id: 'store-green-garden',
    name: 'Green Garden Kitchen',
    description:
      'Farm-fresh salads and grain bowls crafted with locally sourced organic ingredients. Every meal is a celebration of nature.',
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop',
    logo: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=100&h=100&fit=crop',
    rating: 4.8,
    reviewCount: 324,
    deliveryTime: '25-35 min',
    deliveryFee: 2.99,
    minimumOrder: 15,
    address: '123 Wellness Ave, San Francisco, CA',
    cuisine: ['Healthy', 'Salads', 'Vegan', 'Organic'],
    isOpen: true,
    openingHours: {
      open: '08:00',
      close: '21:00',
    },
  },
  {
    id: 'store-zen-bowls',
    name: 'Zen Bowls',
    description:
      'Artisanal poke and grain bowls inspired by Pacific Rim flavors. Fresh fish, premium ingredients, mindful portions.',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop',
    logo: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=100&h=100&fit=crop',
    rating: 4.9,
    reviewCount: 512,
    deliveryTime: '20-30 min',
    deliveryFee: 3.49,
    minimumOrder: 18,
    address: '456 Ocean Blvd, San Francisco, CA',
    cuisine: ['Poke', 'Hawaiian', 'Seafood', 'Healthy'],
    isOpen: true,
    openingHours: {
      open: '10:00',
      close: '22:00',
    },
  },
  {
    id: 'store-nourish-cafe',
    name: 'Nourish Cafe',
    description:
      'Plant-based comfort food that nourishes body and soul. Wholesome ingredients, satisfying flavors.',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop',
    logo: 'https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?w=100&h=100&fit=crop',
    rating: 4.7,
    reviewCount: 289,
    deliveryTime: '30-40 min',
    deliveryFee: 2.49,
    minimumOrder: 12,
    address: '789 Plant St, San Francisco, CA',
    cuisine: ['Vegan', 'Plant-Based', 'Comfort Food'],
    isOpen: true,
    openingHours: {
      open: '09:00',
      close: '20:00',
    },
  },
  {
    id: 'store-protein-power',
    name: 'Protein Power House',
    description:
      'High-protein meals designed for athletes and fitness enthusiasts. Macro-balanced, flavor-forward.',
    image:
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=600&fit=crop',
    logo: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=100&h=100&fit=crop',
    rating: 4.6,
    reviewCount: 198,
    deliveryTime: '25-35 min',
    deliveryFee: 3.99,
    minimumOrder: 20,
    address: '321 Fitness Way, San Francisco, CA',
    cuisine: ['High-Protein', 'Fitness', 'Meal Prep'],
    isOpen: true,
    openingHours: {
      open: '07:00',
      close: '21:00',
    },
  },
]

export function getStoreById(id: string): Store | undefined {
  return mockStores.find((store) => store.id === id)
}

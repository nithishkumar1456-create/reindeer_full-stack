// ============================================
// Reindeer.com - UI Store (Zustand)
// Manages UI state (modals, drawers, loading states)
// ============================================

import { create } from 'zustand'
import type { Dish } from '@/types'

// ============================================
// Types
// ============================================

interface UIState {
  // Cart drawer
  isCartOpen: boolean
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void

  // Customization panel
  isCustomizationOpen: boolean
  customizationDish: Dish | null
  openCustomization: (dish: Dish) => void
  closeCustomization: () => void

  // Mobile menu
  isMobileMenuOpen: boolean
  openMobileMenu: () => void
  closeMobileMenu: () => void
  toggleMobileMenu: () => void

  // Search
  isSearchOpen: boolean
  searchQuery: string
  openSearch: () => void
  closeSearch: () => void
  setSearchQuery: (query: string) => void

  // Loading states
  isPageLoading: boolean
  setPageLoading: (loading: boolean) => void

  // Custom cursor
  cursorVariant: 'default' | 'hover' | 'click'
  setCursorVariant: (variant: 'default' | 'hover' | 'click') => void

  // Theme
  showParticles: boolean
  toggleParticles: () => void
}

// ============================================
// Store
// ============================================

export const useUIStore = create<UIState>((set) => ({
  // Cart drawer
  isCartOpen: false,
  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false }),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),

  // Customization panel
  isCustomizationOpen: false,
  customizationDish: null,
  openCustomization: (dish: Dish) =>
    set({
      isCustomizationOpen: true,
      customizationDish: dish,
    }),
  closeCustomization: () =>
    set({
      isCustomizationOpen: false,
      customizationDish: null,
    }),

  // Mobile menu
  isMobileMenuOpen: false,
  openMobileMenu: () => set({ isMobileMenuOpen: true }),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  toggleMobileMenu: () =>
    set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),

  // Search
  isSearchOpen: false,
  searchQuery: '',
  openSearch: () => set({ isSearchOpen: true }),
  closeSearch: () => set({ isSearchOpen: false, searchQuery: '' }),
  setSearchQuery: (query: string) => set({ searchQuery: query }),

  // Loading states
  isPageLoading: false,
  setPageLoading: (loading: boolean) => set({ isPageLoading: loading }),

  // Custom cursor
  cursorVariant: 'default',
  setCursorVariant: (variant) => set({ cursorVariant: variant }),

  // Theme
  showParticles: true,
  toggleParticles: () =>
    set((state) => ({ showParticles: !state.showParticles })),
}))

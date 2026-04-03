// ============================================
// Reindeer.com - API Endpoints
// Centralized endpoint definitions for Django backend
// ============================================

export const ENDPOINTS = {
  // Authentication
  auth: {
    login: '/auth/login/',
    register: '/auth/register/',
    refresh: '/auth/refresh/',
    logout: '/auth/logout/',
    me: '/auth/me/',
    updateProfile: '/auth/profile/',
    changePassword: '/auth/password/change/',
    resetPassword: '/auth/password/reset/',
    resetPasswordConfirm: '/auth/password/reset/confirm/',
  },

  // Stores
  stores: {
    list: '/stores/',
    detail: (id: string) => `/stores/${id}/`,
    dishes: (id: string) => `/stores/${id}/dishes/`,
    search: '/stores/search/',
  },

  // Dishes
  dishes: {
    list: '/dishes/',
    detail: (id: string) => `/dishes/${id}/`,
    search: '/dishes/search/',
    popular: '/dishes/popular/',
  },

  // Cart
  cart: {
    get: '/cart/',
    addItem: '/cart/items/',
    updateItem: (id: string) => `/cart/items/${id}/`,
    removeItem: (id: string) => `/cart/items/${id}/`,
    clear: '/cart/clear/',
    sync: '/cart/sync/',
  },

  // Orders
  orders: {
    list: '/orders/',
    create: '/orders/',
    detail: (id: string) => `/orders/${id}/`,
    cancel: (id: string) => `/orders/${id}/cancel/`,
    reorder: (id: string) => `/orders/${id}/reorder/`,
  },

  // Addresses
  addresses: {
    list: '/addresses/',
    create: '/addresses/',
    update: (id: string) => `/addresses/${id}/`,
    delete: (id: string) => `/addresses/${id}/`,
    setDefault: (id: string) => `/addresses/${id}/default/`,
  },

  // Payments
  payments: {
    methods: '/payments/methods/',
    addMethod: '/payments/methods/',
    removeMethod: (id: string) => `/payments/methods/${id}/`,
    createIntent: '/payments/intent/',
  },
} as const

// ============================================
// Reindeer.com - MSW Request Handlers
// ============================================

import { http, HttpResponse, delay } from 'msw'
import { mockStores, getStoreById } from './data/stores'
import {
  mockDishes,
  getDishesByStoreId,
  getDishById,
  getPopularDishes,
} from './data/dishes'
import type { User, AuthTokens } from '@/types'

const API_URL = process.env.NEXT_PUBLIC_API_URL || '/api'

// ============================================
// Mock User Data
// ============================================

const mockUser: User = {
  id: 'user-1',
  email: 'demo@reindeer.com',
  firstName: 'Demo',
  lastName: 'User',
  phone: '+1 (555) 123-4567',
  addresses: [
    {
      id: 'addr-1',
      label: 'Home',
      street: '123 Main Street',
      apartment: 'Apt 4B',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102',
      country: 'USA',
      isDefault: true,
    },
  ],
  defaultAddressId: 'addr-1',
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
}

function generateTokens(): { access: string; refresh: string } {
  return {
    access: `mock_access_${Date.now()}`,
    refresh: `mock_refresh_${Date.now()}`,
  }
}

// ============================================
// Handlers
// ============================================

export const handlers = [
  // ============================================
  // Auth Handlers
  // ============================================

  http.post(`${API_URL}/auth/login/`, async ({ request }) => {
    await delay(500)

    const body = (await request.json()) as { email: string; password: string }

    // Simulate validation
    if (!body.email || !body.password) {
      return HttpResponse.json(
        {
          success: false,
          message: 'Email and password are required',
          code: 'VALIDATION_ERROR',
        },
        { status: 400 }
      )
    }

    // Accept any credentials for demo
    return HttpResponse.json({
      success: true,
      data: {
        user: { ...mockUser, email: body.email },
        tokens: generateTokens(),
      },
    })
  }),

  http.post(`${API_URL}/auth/register/`, async ({ request }) => {
    await delay(500)

    const body = (await request.json()) as {
      email: string
      password: string
      firstName: string
      lastName: string
    }

    return HttpResponse.json({
      success: true,
      data: {
        user: {
          ...mockUser,
          email: body.email,
          firstName: body.firstName,
          lastName: body.lastName,
        },
        tokens: generateTokens(),
      },
    })
  }),

  http.post(`${API_URL}/auth/refresh/`, async () => {
    await delay(200)

    return HttpResponse.json({
      success: true,
      data: generateTokens(),
    })
  }),

  http.post(`${API_URL}/auth/logout/`, async () => {
    await delay(200)

    return HttpResponse.json({
      success: true,
      message: 'Logged out successfully',
    })
  }),

  http.get(`${API_URL}/auth/me/`, async () => {
    await delay(300)

    return HttpResponse.json({
      success: true,
      data: mockUser,
    })
  }),

  // ============================================
  // Store Handlers
  // ============================================

  http.get(`${API_URL}/stores/`, async ({ request }) => {
    await delay(400)

    const url = new URL(request.url)
    const search = url.searchParams.get('search')?.toLowerCase()

    let stores = [...mockStores]

    if (search) {
      stores = stores.filter(
        (store) =>
          store.name.toLowerCase().includes(search) ||
          store.cuisine.some((c) => c.toLowerCase().includes(search))
      )
    }

    return HttpResponse.json({
      success: true,
      data: stores,
    })
  }),

  http.get(`${API_URL}/stores/:id/`, async ({ params }) => {
    await delay(300)

    const store = getStoreById(params.id as string)

    if (!store) {
      return HttpResponse.json(
        {
          success: false,
          message: 'Store not found',
          code: 'NOT_FOUND',
        },
        { status: 404 }
      )
    }

    return HttpResponse.json({
      success: true,
      data: store,
    })
  }),

  http.get(`${API_URL}/stores/:id/dishes/`, async ({ params }) => {
    await delay(400)

    const dishes = getDishesByStoreId(params.id as string)

    return HttpResponse.json({
      success: true,
      data: dishes,
    })
  }),

  // ============================================
  // Dish Handlers
  // ============================================

  http.get(`${API_URL}/dishes/`, async ({ request }) => {
    await delay(400)

    const url = new URL(request.url)
    const search = url.searchParams.get('search')?.toLowerCase()
    const storeId = url.searchParams.get('store_id')

    let dishes = [...mockDishes]

    if (storeId) {
      dishes = dishes.filter((dish) => dish.storeId === storeId)
    }

    if (search) {
      dishes = dishes.filter(
        (dish) =>
          dish.name.toLowerCase().includes(search) ||
          dish.description.toLowerCase().includes(search)
      )
    }

    return HttpResponse.json({
      success: true,
      data: dishes,
    })
  }),

  http.get(`${API_URL}/dishes/popular/`, async () => {
    await delay(300)

    return HttpResponse.json({
      success: true,
      data: getPopularDishes(),
    })
  }),

  http.get(`${API_URL}/dishes/:id/`, async ({ params }) => {
    await delay(300)

    const dish = getDishById(params.id as string)

    if (!dish) {
      return HttpResponse.json(
        {
          success: false,
          message: 'Dish not found',
          code: 'NOT_FOUND',
        },
        { status: 404 }
      )
    }

    return HttpResponse.json({
      success: true,
      data: dish,
    })
  }),

  // ============================================
  // Cart Handlers
  // ============================================

  http.get(`${API_URL}/cart/`, async () => {
    await delay(200)

    // Return empty cart for mock (client-side cart is primary)
    return HttpResponse.json({
      success: true,
      data: {
        items: [],
        storeId: null,
        subtotal: 0,
        deliveryFee: 0,
        tax: 0,
        total: 0,
      },
    })
  }),

  http.post(`${API_URL}/cart/items/`, async ({ request }) => {
    await delay(300)

    const body = await request.json()

    return HttpResponse.json({
      success: true,
      data: {
        id: `cart_item_${Date.now()}`,
        ...body,
      },
    })
  }),

  http.post(`${API_URL}/cart/sync/`, async ({ request }) => {
    await delay(300)

    const body = await request.json()

    return HttpResponse.json({
      success: true,
      data: body,
    })
  }),

  // ============================================
  // Order Handlers
  // ============================================

  http.post(`${API_URL}/orders/`, async ({ request }) => {
    await delay(800)

    const body = await request.json()

    return HttpResponse.json({
      success: true,
      data: {
        id: `order_${Date.now()}`,
        status: 'confirmed',
        estimatedDelivery: '30-40 min',
        createdAt: new Date().toISOString(),
        ...body,
      },
    })
  }),

  http.get(`${API_URL}/orders/`, async () => {
    await delay(400)

    return HttpResponse.json({
      success: true,
      data: [],
    })
  }),
]

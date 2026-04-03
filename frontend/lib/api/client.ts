// ============================================
// Reindeer.com - API Client
// Production-ready client for Django backend integration
// Supports both same-domain (reverse proxy) and CORS configurations
// ============================================

import axios, {
  type AxiosInstance,
  type AxiosError,
  type InternalAxiosRequestConfig,
} from 'axios'
import type { ApiError, ApiResponse, AuthTokens } from '@/types'

// ============================================
// Configuration
// ============================================

const API_URL = process.env.NEXT_PUBLIC_API_URL || '/api'
const TOKEN_STORAGE_KEY =
  process.env.NEXT_PUBLIC_JWT_STORAGE_KEY || 'reindeer_auth'

// ============================================
// Token Management
// ============================================

export const tokenManager = {
  getTokens(): AuthTokens | null {
    if (typeof window === 'undefined') return null
    try {
      const stored = localStorage.getItem(TOKEN_STORAGE_KEY)
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  },

  setTokens(tokens: AuthTokens): void {
    if (typeof window === 'undefined') return
    localStorage.setItem(TOKEN_STORAGE_KEY, JSON.stringify(tokens))
  },

  clearTokens(): void {
    if (typeof window === 'undefined') return
    localStorage.removeItem(TOKEN_STORAGE_KEY)
  },

  isTokenExpired(): boolean {
    const tokens = this.getTokens()
    if (!tokens) return true
    // Add 30 second buffer
    return Date.now() >= tokens.expiresAt - 30000
  },
}

// ============================================
// Axios Instance
// ============================================

const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
  // Enable credentials for same-domain cookies if needed
  withCredentials: true,
})

// ============================================
// Request Interceptor
// ============================================

let isRefreshing = false
let refreshSubscribers: ((token: string) => void)[] = []

function subscribeTokenRefresh(cb: (token: string) => void) {
  refreshSubscribers.push(cb)
}

function onTokenRefreshed(token: string) {
  refreshSubscribers.forEach((cb) => cb(token))
  refreshSubscribers = []
}

apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const tokens = tokenManager.getTokens()

    if (tokens?.accessToken) {
      config.headers.Authorization = `Bearer ${tokens.accessToken}`
    }

    return config
  },
  (error) => Promise.reject(error)
)

// ============================================
// Response Interceptor - Handle 401 & Refresh
// ============================================

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiError>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean
    }

    // If 401 and not already retrying
    if (error.response?.status === 401 && !originalRequest._retry) {
      const tokens = tokenManager.getTokens()

      // No refresh token available, redirect to login
      if (!tokens?.refreshToken) {
        tokenManager.clearTokens()
        if (typeof window !== 'undefined') {
          window.location.href = '/login'
        }
        return Promise.reject(error)
      }

      // Already refreshing, queue this request
      if (isRefreshing) {
        return new Promise((resolve) => {
          subscribeTokenRefresh((token: string) => {
            originalRequest.headers.Authorization = `Bearer ${token}`
            resolve(apiClient(originalRequest))
          })
        })
      }

      originalRequest._retry = true
      isRefreshing = true

      try {
        // Attempt to refresh token
        const response = await axios.post<
          ApiResponse<{ access: string; refresh: string }>
        >(`${API_URL}/auth/refresh/`, {
          refresh: tokens.refreshToken,
        })

        const { access, refresh } = response.data.data

        // Calculate expiration (assuming 15 minute access token)
        const expiresAt = Date.now() + 15 * 60 * 1000

        tokenManager.setTokens({
          accessToken: access,
          refreshToken: refresh,
          expiresAt,
        })

        onTokenRefreshed(access)
        originalRequest.headers.Authorization = `Bearer ${access}`

        return apiClient(originalRequest)
      } catch (refreshError) {
        // Refresh failed, clear tokens and redirect
        tokenManager.clearTokens()
        if (typeof window !== 'undefined') {
          window.location.href = '/login'
        }
        return Promise.reject(refreshError)
      } finally {
        isRefreshing = false
      }
    }

    // Transform error to standard format
    const apiError: ApiError = {
      message:
        error.response?.data?.message ||
        error.message ||
        'An unexpected error occurred',
      code: error.response?.data?.code || 'UNKNOWN_ERROR',
      field: error.response?.data?.field,
      details: error.response?.data?.details,
    }

    return Promise.reject(apiError)
  }
)

// ============================================
// API Methods
// ============================================

export const api = {
  get: <T>(url: string, config?: object) =>
    apiClient.get<ApiResponse<T>>(url, config).then((res) => res.data),

  post: <T>(url: string, data?: unknown, config?: object) =>
    apiClient.post<ApiResponse<T>>(url, data, config).then((res) => res.data),

  put: <T>(url: string, data?: unknown, config?: object) =>
    apiClient.put<ApiResponse<T>>(url, data, config).then((res) => res.data),

  patch: <T>(url: string, data?: unknown, config?: object) =>
    apiClient.patch<ApiResponse<T>>(url, data, config).then((res) => res.data),

  delete: <T>(url: string, config?: object) =>
    apiClient.delete<ApiResponse<T>>(url, config).then((res) => res.data),
}

export default apiClient

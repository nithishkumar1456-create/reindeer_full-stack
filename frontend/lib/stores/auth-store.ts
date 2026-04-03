// ============================================
// Reindeer.com - Auth Store (Zustand)
// Manages user authentication state with JWT
// ============================================

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  User,
  AuthTokens,
  LoginCredentials,
  RegisterData,
  ApiError,
} from '@/types'
import { api, tokenManager } from '@/lib/api/client'
import { ENDPOINTS } from '@/lib/api/endpoints'

// ============================================
// Types
// ============================================

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: ApiError | null

  // Actions
  login: (credentials: LoginCredentials | { email: string; password: string }) => Promise<void>
  register: (data: RegisterData | { email: string; password: string; firstName: string; lastName: string }) => Promise<void>
  logout: () => Promise<void>
  fetchUser: () => Promise<void>
  updateProfile: (data: Partial<User>) => Promise<void>
  clearError: () => void
  setUser: (user: User | null) => void
}

// ============================================
// Store
// ============================================

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (credentials: LoginCredentials) => {
        set({ isLoading: true, error: null })

        try {
          const response = await api.post<{
            user: User
            tokens: { access: string; refresh: string }
          }>(ENDPOINTS.auth.login, credentials)

          const { user, tokens } = response.data

          // Store tokens
          tokenManager.setTokens({
            accessToken: tokens.access,
            refreshToken: tokens.refresh,
            expiresAt: Date.now() + 15 * 60 * 1000, // 15 minutes
          })

          set({
            user,
            isAuthenticated: true,
            isLoading: false,
          })
        } catch (error) {
          set({
            error: error as ApiError,
            isLoading: false,
          })
          throw error
        }
      },

      register: async (data: RegisterData) => {
        set({ isLoading: true, error: null })

        try {
          const response = await api.post<{
            user: User
            tokens: { access: string; refresh: string }
          }>(ENDPOINTS.auth.register, data)

          const { user, tokens } = response.data

          tokenManager.setTokens({
            accessToken: tokens.access,
            refreshToken: tokens.refresh,
            expiresAt: Date.now() + 15 * 60 * 1000,
          })

          set({
            user,
            isAuthenticated: true,
            isLoading: false,
          })
        } catch (error) {
          set({
            error: error as ApiError,
            isLoading: false,
          })
          throw error
        }
      },

      logout: async () => {
        set({ isLoading: true })

        try {
          const tokens = tokenManager.getTokens()
          if (tokens?.refreshToken) {
            await api.post(ENDPOINTS.auth.logout, {
              refresh: tokens.refreshToken,
            })
          }
        } catch {
          // Continue with logout even if API call fails
        } finally {
          tokenManager.clearTokens()
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          })
        }
      },

      fetchUser: async () => {
        const tokens = tokenManager.getTokens()
        if (!tokens?.accessToken) {
          set({ isAuthenticated: false, user: null })
          return
        }

        set({ isLoading: true })

        try {
          const response = await api.get<User>(ENDPOINTS.auth.me)
          set({
            user: response.data,
            isAuthenticated: true,
            isLoading: false,
          })
        } catch {
          tokenManager.clearTokens()
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          })
        }
      },

      updateProfile: async (data: Partial<User>) => {
        set({ isLoading: true, error: null })

        try {
          const response = await api.patch<User>(
            ENDPOINTS.auth.updateProfile,
            data
          )
          set({
            user: response.data,
            isLoading: false,
          })
        } catch (error) {
          set({
            error: error as ApiError,
            isLoading: false,
          })
          throw error
        }
      },

      clearError: () => set({ error: null }),

      setUser: (user: User | null) =>
        set({
          user,
          isAuthenticated: !!user,
        }),
    }),
    {
      name: 'reindeer-auth',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)

import { defineStore } from 'pinia'

interface User {
  name: string
  email: string
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('cone_token') || null as string | null,
    user: JSON.parse(localStorage.getItem('cone_user') || 'null') as User | null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    setAuth(token: string, user: User) {
      this.token = token
      this.user = user
      localStorage.setItem('cone_token', token)
      localStorage.setItem('cone_user', JSON.stringify(user))
    },

    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('cone_token')
      localStorage.removeItem('cone_user')
    },

    // In real app this would validate token with backend
    initialize() {
      // already loaded from localStorage in state
    },
  },
})

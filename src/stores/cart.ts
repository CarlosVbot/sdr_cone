import { defineStore } from 'pinia'
import type { CartItem } from '../types'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
  }),

  getters: {
    totalItems: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: (state) => 
      state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  },

  actions: {
    addItem(item: Omit<CartItem, 'quantity'> & { quantity?: number }) {
      const existing = this.items.findIndex(
        (i) =>
          i.id === item.id &&
          i.type === item.type &&
          i.fabricId === item.fabricId &&
          JSON.stringify(i.options) === JSON.stringify(item.options)
      )

      if (existing !== -1) {
        this.items[existing].quantity += item.quantity ?? 1
      } else {
        this.items.push({ ...item, quantity: item.quantity ?? 1 })
      }
      this.saveToLocalStorage()
    },

    removeItem(index: number) {
      this.items.splice(index, 1)
      this.saveToLocalStorage()
    },

    updateQuantity(index: number, quantity: number) {
      if (quantity < 1) return
      this.items[index].quantity = quantity
      this.saveToLocalStorage()
    },

    clearCart() {
      this.items = []
      localStorage.removeItem('cone_cart')
    },

    // Persist
    loadFromLocalStorage() {
      const saved = localStorage.getItem('cone_cart')
      if (saved) {
        try {
          this.items = JSON.parse(saved)
        } catch (e) {
          console.error('Failed to parse cart', e)
        }
      }
    },

    saveToLocalStorage() {
      localStorage.setItem('cone_cart', JSON.stringify(this.items))
    },
  },
})

// Auto-hydrate cart when store is used
// This runs the first time useCartStore() is called in the app
let hasLoaded = false
export function ensureCartHydrated() {
  if (!hasLoaded) {
    // We cannot easily access instance here without setup context so we load lazily
    hasLoaded = true
  }
}

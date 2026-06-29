<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useCartStore } from '../stores/cart'
import { Trash2 } from '@lucide/vue'
import { useRouter } from 'vue-router'

const cartStore = useCartStore()
const router = useRouter()

onMounted(() => {
  cartStore.loadFromLocalStorage()
})

const items = computed(() => cartStore.items)
const total = computed(() => cartStore.totalPrice)

function remove(index: number) {
  cartStore.removeItem(index)
}

function updateQty(index: number, qty: number) {
  cartStore.updateQuantity(index, qty)
}

function checkout() {
  if (!items.value.length) return
  const confirmed = confirm(`Checkout for €${total.value}? (This is a demo)`)
  if (confirmed) {
    alert('Thank you! Your order has been placed. (Demo — no real payment processed)')
    cartStore.clearCart()
    router.push('/')
  }
}
</script>

<template>
  <div class="max-w-4xl mx-auto px-6 py-10">
    <div class="mb-8">
      <div class="text-[#854d0e] uppercase text-xs tracking-[2px]">YOUR ORDER</div>
      <h1 class="text-5xl tracking-[-2px] font-semibold">Cart</h1>
    </div>

    <div v-if="items.length === 0" class="bg-[#fafaf9] rounded-3xl py-16 px-6 text-center">
      <div class="text-6xl mb-4 opacity-30">🧵</div>
      <p class="text-xl font-medium">Your cart is empty</p>
      <p class="text-[#78716c] mt-1">Start with beautiful fabrics or a custom piece.</p>
      <div class="flex gap-3 justify-center mt-7">
        <router-link to="/shop" class="btn-primary px-7 py-2.5 text-sm rounded-full">Browse Shop</router-link>
        <router-link to="/custom" class="px-7 py-2.5 text-sm rounded-full border border-stone-300">Start Custom</router-link>
      </div>
    </div>

    <div v-else class="grid lg:grid-cols-5 gap-8">
      <!-- Items -->
      <div class="lg:col-span-3">
        <div class="divide-y border border-stone-200 rounded-3xl overflow-hidden bg-white">
          <div 
            v-for="(item, idx) in items" 
            :key="idx"
            class="flex gap-5 p-5"
          >
            <div class="w-20 h-20 rounded-2xl bg-stone-100 overflow-hidden flex-shrink-0 border">
              <div 
                v-if="item.type === 'fabric'" 
                class="w-full h-full fabric-pattern" 
                :style="{ backgroundColor: '#e2d9cc' }"
              ></div>
              <div v-else class="w-full h-full bg-gradient-to-br from-stone-300 to-stone-400"></div>
            </div>

            <div class="flex-1 min-w-0 pt-1">
              <div class="flex justify-between gap-x-4">
                <div>
                  <div class="font-medium tracking-tight">{{ item.name }}</div>
                  <div v-if="item.fabricName" class="text-xs text-[#78716c]">
                    {{ item.fabricName }} — {{ item.fabricColor }}
                  </div>
                  <div v-if="item.meters" class="text-xs text-[#78716c]">
                    {{ item.meters }} meters
                  </div>
                  <div v-if="item.options" class="text-[10px] text-stone-500 mt-px">
                    {{ item.options.fit || item.options.garmentType }}
                    <span v-if="item.options.measurements"> • {{ item.options.measurements }}</span>
                  </div>
                </div>
                <div class="text-right">
                  <div class="font-mono tabular-nums">€{{ (item.price * item.quantity).toFixed(0) }}</div>
                  <div class="text-[10px] text-stone-400">€{{ item.price }} each</div>
                </div>
              </div>

              <!-- Quantity + remove -->
              <div class="flex items-center gap-3 mt-4">
                <div class="inline-flex items-center rounded-full border border-stone-200">
                  <button @click="updateQty(idx, item.quantity - 1)" class="px-3 py-px text-lg leading-none active:bg-stone-100 rounded-l-full">-</button>
                  <span class="px-3 font-mono tabular-nums text-sm">{{ item.quantity }}</span>
                  <button @click="updateQty(idx, item.quantity + 1)" class="px-3 py-px text-lg leading-none active:bg-stone-100 rounded-r-full">+</button>
                </div>

                <button 
                  @click="remove(idx)" 
                  class="ml-auto flex items-center gap-1 text-red-600/80 hover:text-red-600 text-xs font-medium"
                >
                  <Trash2 class="w-3.5 h-3.5" /> REMOVE
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Summary -->
      <div class="lg:col-span-2">
        <div class="bg-white border border-stone-200 rounded-3xl p-6 sticky top-20">
          <div class="text-sm text-stone-500">Order Summary</div>

          <div class="flex justify-between font-medium text-xl mt-3 mb-5">
            <div>Total</div>
            <div class="font-mono tabular-nums">€{{ total }}</div>
          </div>

          <div class="space-y-2 text-xs text-stone-500 mb-6">
            <div class="flex justify-between"><div>Shipping</div> <div class="text-[#854d0e]">Calculated at checkout</div></div>
            <div class="flex justify-between"><div>Lead time</div> <div>2–6 weeks</div></div>
          </div>

          <button 
            @click="checkout"
            class="w-full bg-[#1f2937] text-white font-medium text-sm py-3.5 rounded-full active:bg-black"
          >
            CHECKOUT
          </button>

          <div class="text-center mt-3 text-[11px] text-stone-400">Secure checkout • 30-day returns</div>

          <button 
            @click="cartStore.clearCart()" 
            class="block mx-auto text-xs mt-4 text-red-900/60 hover:text-red-700 underline"
          >
            Empty cart
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ShoppingBag, LogOut } from '@lucide/vue'
import { useCartStore } from './stores/cart'
import { useAuthStore } from './stores/auth'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { computed, onMounted } from 'vue'

const cartStore = useCartStore()
const authStore = useAuthStore()
const router = useRouter()

const cartCount = computed(() => cartStore.totalItems)
const isAuthenticated = computed(() => authStore.isAuthenticated)
const user = computed(() => authStore.user)

function handleLogout() {
  authStore.logout()
  router.push('/')
}

onMounted(() => {
  cartStore.loadFromLocalStorage()
  authStore.initialize()
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white">
    <!-- Navbar -->
    <nav class="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-stone-200">
      <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div class="flex items-center gap-x-3">
          <RouterLink to="/" class="flex items-center gap-x-2">
            <div class="w-8 h-8 bg-[#1f2937] rounded-full flex items-center justify-center">
              <span class="text-white font-semibold tracking-[-1px] text-lg leading-none mt-px">C</span>
            </div>
            <span class="font-semibold tracking-[-0.5px] text-2xl text-[#1f2937]">Cône</span>
          </RouterLink>
          <span class="hidden md:block text-[10px] px-1.5 py-px rounded bg-stone-100 text-stone-500 tracking-[1px] font-medium">EST 2021</span>
        </div>

        <div class="flex items-center gap-x-7 text-sm">
          <RouterLink to="/shop" class="nav-link text-[#44403c] hover:text-[#1f2937] font-medium">Shop</RouterLink>
          <RouterLink to="/custom" class="nav-link text-[#44403c] hover:text-[#1f2937] font-medium">Custom</RouterLink>
          
          <RouterLink 
            to="/cart" 
            class="flex items-center gap-x-1.5 font-medium relative"
          >
            <ShoppingBag class="w-4 h-4" />
            <span>Cart</span>
            <span 
              v-if="cartCount > 0" 
              class="absolute -top-1.5 -right-2 bg-[#854d0e] text-white text-[10px] font-mono min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center"
            >
              {{ cartCount }}
            </span>
          </RouterLink>

          <!-- Auth area -->
          <template v-if="isAuthenticated && user">
            <div class="flex items-center gap-x-2 pl-3 border-l border-stone-200">
              <span class="text-[#44403c] font-medium hidden sm:block">{{ user.name }}</span>
              <button 
                @click="handleLogout"
                class="flex items-center gap-x-1 text-[#78716c] hover:text-[#1f2937] px-2 py-1 rounded-lg hover:bg-stone-100 transition text-sm"
              >
                <LogOut class="w-3.5 h-3.5" />
                <span class="hidden sm:inline">Logout</span>
              </button>
            </div>
          </template>
          <template v-else>
            <RouterLink 
              to="/login" 
              class="font-medium text-[#44403c] hover:text-[#1f2937] px-4 py-1.5 rounded-full hover:bg-stone-100 transition"
            >
              Login
            </RouterLink>
          </template>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="flex-1">
      <RouterView />
    </main>

    <!-- Footer -->
    <footer class="bg-[#1f2937] text-stone-400 py-12 mt-auto">
      <div class="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-y-8 text-sm">
        <div>
          <div class="flex items-center gap-x-2 mb-3">
            <div class="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center">
              <span class="text-white text-sm font-medium">C</span>
            </div>
            <span class="text-white font-semibold tracking-tight">Cône</span>
          </div>
          <p class="text-xs leading-relaxed max-w-[18ch]">
            Timeless fabrics and thoughtfully made clothing. 
            Bespoke service since 2021.
          </p>
        </div>
        <div class="space-y-1 text-xs md:text-sm">
          <div class="text-white font-medium mb-1.5">Explore</div>
          <RouterLink to="/shop" class="block hover:text-stone-200">All Fabrics &amp; Clothing</RouterLink>
          <RouterLink to="/custom" class="block hover:text-stone-200">Bespoke Customizer</RouterLink>
        </div>
        <div class="space-y-1 text-xs md:text-sm">
          <div class="text-white font-medium mb-1.5">Studio</div>
          <div>Paris &amp; New York</div>
          <div>contact@cone.studio</div>
          <div class="pt-2 text-[10px]">© {{ new Date().getFullYear() }} Cône Atelier</div>
        </div>
      </div>
    </footer>
  </div>
</template>

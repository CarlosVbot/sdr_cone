<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

// Sample credentials for demo
const DEMO_EMAIL = 'demo@cone.studio'
const DEMO_PASSWORD = 'password123'

async function handleLogin() {
  error.value = ''
  loading.value = true

  try {
    // === SAMPLE LOGIN REQUEST ===
    // Replace this entire block with a real fetch/axios call later.
    const response = await fakeLoginRequest(email.value, password.value)

    if (response.token) {
      // Store token + user in Pinia + localStorage
      authStore.setAuth(response.token, response.user)

      // Redirect to main page (home)
      router.push('/')
    } else {
      throw new Error('No token received')
    }
  } catch (e: any) {
    error.value = e.message || 'Login failed. Please try again.'
  } finally {
    loading.value = false
  }
}

// Fake API call — returns a placeholder token
async function fakeLoginRequest(email: string, password: string): Promise<{ token: string; user: { name: string; email: string } }> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 650))

  // Demo credentials
  if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
    return {
      token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFsZXggUml2ZXJhIiwiZXhwIjoxNzM1Njg5MDAwfQ.fake-signature-for-demo-only',
      user: {
        name: 'Alex Rivera',
        email: email,
      },
    }
  }

  // Simulate invalid credentials error
  throw new Error('Invalid email or password')
}
</script>

<template>
  <div class="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-[#fafaf9] px-6 py-12">
    <div class="w-full max-w-md">
      <!-- Header -->
      <div class="text-center mb-10">
        <div class="inline-flex items-center gap-x-2 mb-4">
          <div class="w-9 h-9 bg-[#1f2937] rounded-full flex items-center justify-center">
            <span class="text-white font-semibold text-xl tracking-[-1.5px]">C</span>
          </div>
          <span class="text-3xl font-semibold tracking-[-1px] text-[#1f2937]">Cône</span>
        </div>
        <h1 class="text-3xl font-semibold tracking-tight">Welcome back</h1>
        <p class="text-[#78716c] mt-1.5">Sign in to access your orders and custom pieces</p>
      </div>

      <!-- Login Card -->
      <div class="bg-white border border-stone-200 rounded-3xl p-8 shadow-sm">
        <form @submit.prevent="handleLogin" class="space-y-5">
          <!-- Email -->
          <div>
            <label class="block text-sm font-medium text-[#44403c] mb-1.5">Email address</label>
            <input
              v-model="email"
              type="email"
              required
              placeholder="you@studio.com"
              class="w-full border border-stone-200 focus:border-[#854d0e] rounded-2xl px-4 py-3 text-sm outline-none transition"
            />
          </div>

          <!-- Password -->
          <div>
            <label class="block text-sm font-medium text-[#44403c] mb-1.5">Password</label>
            <input
              v-model="password"
              type="password"
              required
              placeholder="••••••••"
              class="w-full border border-stone-200 focus:border-[#854d0e] rounded-2xl px-4 py-3 text-sm outline-none transition"
            />
          </div>

          <!-- Error -->
          <div v-if="error" class="text-red-600 text-sm bg-red-50 border border-red-100 px-4 py-2.5 rounded-2xl">
            {{ error }}
          </div>

          <!-- Submit -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full btn-primary py-3.5 rounded-2xl text-sm font-medium disabled:opacity-60 flex items-center justify-center gap-2"
          >
            <span v-if="loading">Signing in...</span>
            <span v-else>Sign in</span>
          </button>
        </form>

        <!-- Demo hint -->
        <div class="mt-6 text-xs text-center border-t pt-5 text-[#78716c]">
          Demo credentials:<br />
          <span class="font-mono">{{ DEMO_EMAIL }}</span> / <span class="font-mono">{{ DEMO_PASSWORD }}</span>
        </div>
      </div>

      <p class="text-center text-xs text-[#78716c] mt-6">
        This is a demo login. No real account is created.
      </p>
    </div>
  </div>
</template>

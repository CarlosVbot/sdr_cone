<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { fabrics } from '../data/products'
import type { CustomGarment } from '../types'
import { useCartStore } from '../stores/cart'
import { Plus } from '@lucide/vue'

const cartStore = useCartStore()

const garmentTypes = ['Shirt', 'Trousers', 'Blazer', 'Dress'] as const

const selectedType = ref<typeof garmentTypes[number]>('Shirt')
const selectedFabricId = ref(fabrics[0].id)
const selectedColor = ref(fabrics[0].colors[0].hex)
const selectedColorName = ref(fabrics[0].colors[0].name)
const fit = ref<'Slim' | 'Regular' | 'Relaxed'>('Regular')

const measurements = ref({
  chest: 102,
  waist: 82,
  length: 75,
  sleeve: 84,
})

const notes = ref('')

// Compute the chosen fabric
const selectedFabric = computed(() => fabrics.find(f => f.id === selectedFabricId.value)!)

// Auto update color when fabric changes
watch(selectedFabricId, (newId) => {
  const fab = fabrics.find(f => f.id === newId)!
  selectedColor.value = fab.colors[0].hex
  selectedColorName.value = fab.colors[0].name
})

// Pricing calculation (simple)
const basePrices: Record<typeof garmentTypes[number], number> = {
  Shirt: 145,
  Trousers: 215,
  Blazer: 365,
  Dress: 195,
}

const fabricSurcharge = computed(() => Math.round((selectedFabric.value.pricePerMeter - 25) * 0.65))

const estimatedPrice = computed(() => {
  return basePrices[selectedType.value] + fabricSurcharge.value
})

// Build garment summary
const currentGarment = computed<CustomGarment>(() => ({
  type: selectedType.value,
  fabricId: selectedFabricId.value,
  color: selectedColorName.value,
  options: { fit: fit.value },
  measurements: { ...measurements.value },
}))

function selectColor(color: { name: string; hex: string }) {
  selectedColor.value = color.hex
  selectedColorName.value = color.name
}

function addCustomToCart() {
  const garment = currentGarment.value
  const fabric = selectedFabric.value

    cartStore.addItem({
    id: `custom-${Date.now()}`,
    type: 'clothing',
    name: `Custom ${garment.type}`,
    price: estimatedPrice.value,
    quantity: 1,
    fabricId: garment.fabricId,
    fabricName: fabric.name,
    fabricColor: garment.color,
    options: {
      garmentType: garment.type,
      fit: garment.options.fit,
      measurements: `${measurements.value.chest}/${measurements.value.waist}cm`,
      notes: notes.value || undefined,
    } as any,
  })

  // Confirmation UX
  alert(`Added custom ${garment.type} to cart. Total €${estimatedPrice.value}`)
}

// Reset measurements helper (basic sizes)
function applyPreset(preset: string) {
  if (preset === 'S') {
    measurements.value = { chest: 96, waist: 78, length: 72, sleeve: 80 }
  } else if (preset === 'M') {
    measurements.value = { chest: 102, waist: 82, length: 75, sleeve: 84 }
  } else if (preset === 'L') {
    measurements.value = { chest: 110, waist: 90, length: 77, sleeve: 86 }
  }
}
</script>

<template>
  <div class="max-w-6xl mx-auto px-6 py-10">
    <div class="max-w-2xl mb-8">
      <div class="text-[#854d0e] uppercase tracking-[2px] text-xs font-medium">ATELIER</div>
      <h1 class="text-5xl tracking-[-2.5px] font-semibold">Custom Studio</h1>
      <p class="mt-2 text-lg text-[#78716c]">
        Select your garment, fabric, and fit. We'll tailor it perfectly to you.
      </p>
    </div>

    <div class="grid lg:grid-cols-5 gap-8">
      <!-- Controls -->
      <div class="lg:col-span-3 space-y-8">
        <!-- Garment type -->
        <div>
          <div class="uppercase font-medium text-xs tracking-widest mb-3 text-stone-500">1. GARMENT</div>
          <div class="flex flex-wrap gap-2">
            <button 
              v-for="type in garmentTypes" 
              :key="type"
              @click="selectedType = type"
              class="px-6 py-2 border text-sm rounded-full transition-all"
              :class="selectedType === type ? 'bg-[#1f2937] text-white border-[#1f2937]' : 'hover:bg-stone-50 border-stone-200'"
            >
              {{ type }}
            </button>
          </div>
        </div>

        <!-- Fabric -->
        <div>
          <div class="uppercase font-medium text-xs tracking-widest mb-3 text-stone-500">2. FABRIC</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            <button
              v-for="fabric in fabrics"
              :key="fabric.id"
              @click="selectedFabricId = fabric.id"
              class="text-left p-4 rounded-2xl border flex gap-3 items-start transition-all"
              :class="selectedFabricId === fabric.id ? 'ring-1 ring-[#854d0e] border-[#854d0e]' : 'border-stone-200 hover:border-stone-300'"
            >
              <div class="w-8 h-8 flex-shrink-0 rounded-full border mt-px" :style="{ background: fabric.colors[0].hex }"></div>
              <div class="min-w-0">
                <div class="font-medium leading-tight">{{ fabric.name }}</div>
                <div class="text-xs text-stone-500">{{ fabric.material }} · €{{ fabric.pricePerMeter }}/m</div>
              </div>
            </button>
          </div>

          <!-- Colors for fabric -->
          <div class="mt-4">
            <div class="text-xs tracking-wider text-stone-500 mb-2 pl-0.5">COLOR</div>
            <div class="flex gap-3">
              <div 
                v-for="color in selectedFabric.colors" 
                :key="color.hex"
                @click="selectColor(color)"
                class="swatch"
                :class="{ active: selectedColor === color.hex }"
                :style="{ backgroundColor: color.hex }"
                :title="color.name"
              />
            </div>
            <div class="text-xs mt-1.5 text-[#78716c] pl-1">{{ selectedColorName }}</div>
          </div>
        </div>

        <!-- Fit + details -->
        <div>
          <div class="uppercase font-medium text-xs tracking-widest mb-3 text-stone-500">3. FIT &amp; DETAILS</div>
          
          <div class="flex gap-2 mb-5">
            <button 
              v-for="f in ['Slim', 'Regular', 'Relaxed'] as const" 
              :key="f"
              @click="fit = f"
              class="px-5 py-1.5 rounded-full text-sm border"
              :class="fit === f ? 'bg-[#854d0e] text-white border-[#854d0e]' : 'border-stone-200 hover:bg-stone-50'"
            >
              {{ f }}
            </button>
          </div>

          <div>
            <label class="block text-xs tracking-widest text-stone-500 mb-1.5">SPECIAL INSTRUCTIONS</label>
            <textarea 
              v-model="notes" 
              placeholder="E.g. no buttons on cuffs, shorter length, monogram..." 
              rows="2"
              class="w-full text-sm border border-stone-200 rounded-2xl p-4 focus:border-[#854d0e] outline-none"
            ></textarea>
          </div>
        </div>

        <!-- Measurements -->
        <div>
          <div class="flex items-center justify-between mb-2">
            <div>
              <div class="uppercase font-medium text-xs tracking-widest text-stone-500">4. YOUR MEASUREMENTS (cm)</div>
            </div>
            <div class="text-[10px] flex gap-1 text-[#854d0e]">
              <button @click="applyPreset('S')" class="underline hover:no-underline">S</button>
              <button @click="applyPreset('M')" class="underline hover:no-underline">M</button>
              <button @click="applyPreset('L')" class="underline hover:no-underline">L</button>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label class="text-xs text-stone-500">Chest</label>
              <input v-model.number="measurements.chest" type="number" class="w-full border px-4 py-2 rounded-xl text-lg font-medium" />
            </div>
            <div>
              <label class="text-xs text-stone-500">Waist</label>
              <input v-model.number="measurements.waist" type="number" class="w-full border px-4 py-2 rounded-xl text-lg font-medium" />
            </div>
            <div>
              <label class="text-xs text-stone-500">Length</label>
              <input v-model.number="measurements.length" type="number" class="w-full border px-4 py-2 rounded-xl text-lg font-medium" />
            </div>
            <div>
              <label class="text-xs text-stone-500">Sleeve / Inseam</label>
              <input v-model.number="measurements.sleeve" type="number" class="w-full border px-4 py-2 rounded-xl text-lg font-medium" />
            </div>
          </div>
          <p class="mt-2 text-xs text-stone-400">Our team will contact you to confirm fit after checkout.</p>
        </div>
      </div>

      <!-- Preview / Summary -->
      <div class="lg:col-span-2">
        <div class="sticky top-20 bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-sm">
          <!-- Visual preview -->
          <div class="aspect-video bg-stone-900 relative flex items-center justify-center overflow-hidden">
            <div class="text-center text-white">
              <div class="uppercase tracking-[2px] text-xs mb-1 opacity-60">PREVIEW</div>
              <div class="text-4xl font-semibold tracking-[-1px]">{{ selectedType }}</div>
              <div class="mt-1 flex justify-center">
                <div 
                  class="inline-block px-5 py-0.5 rounded text-xs font-mono tracking-wider border border-white/30"
                  :style="{ backgroundColor: selectedColor + '33', color: '#fff' }"
                >
                  {{ selectedFabric.name }} — {{ selectedColorName }}
                </div>
              </div>
            </div>
            <div class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/50"></div>
          </div>

          <div class="p-6 text-sm">
            <div class="flex justify-between items-start">
              <div>
                <div class="font-medium text-xl tracking-tight">{{ selectedType }} in {{ selectedFabric.name }}</div>
                <div class="text-[#78716c]">{{ fit }} fit • {{ selectedColorName }}</div>
              </div>
              <div class="text-right font-mono text-2xl font-semibold tabular-nums text-[#1f2937]">
                €{{ estimatedPrice }}
              </div>
            </div>

            <div class="my-5 border-t border-stone-200 pt-5 text-xs grid grid-cols-2 gap-y-1 text-stone-500">
              <div>Fabric cost adjustment</div>
              <div class="text-right font-medium text-[#1f2937]">+ €{{ fabricSurcharge }}</div>
              <div>Base price</div>
              <div class="text-right font-medium text-[#1f2937]">€{{ basePrices[selectedType] }}</div>
            </div>

            <div class="text-xs bg-[#fafaf9] p-4 rounded-2xl mb-5">
              <div class="font-medium mb-1">Measurements</div>
              <div class="flex gap-x-4 text-[#78716c]">
                <div>Chest: <span class="font-medium text-[#44403c]">{{ measurements.chest }}cm</span></div>
                <div>Waist: <span class="font-medium text-[#44403c]">{{ measurements.waist }}cm</span></div>
              </div>
            </div>

            <button 
              @click="addCustomToCart"
              class="w-full flex justify-center items-center gap-2 btn-accent py-3.5 text-sm font-medium rounded-full active:scale-[0.985] transition"
            >
              <Plus class="w-4 h-4" /> ADD CUSTOM PIECE TO CART
            </button>

            <div class="text-center text-[10px] mt-2 text-stone-400">Ships in 4–6 weeks • Free adjustments within 30 days</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

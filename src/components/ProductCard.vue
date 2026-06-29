<script setup lang="ts">
import type { ClothingItem, Fabric } from '../types'
import { useCartStore } from '../stores/cart'
import { getFabricById } from '../data/products'
import { ShoppingBag } from '@lucide/vue'
import { ref } from 'vue'

const props = defineProps<{
  item: ClothingItem | Fabric
  type: 'clothing' | 'fabric'
}>()

const cartStore = useCartStore()

const isClothing = props.type === 'clothing'
const clothing = isClothing ? (props.item as ClothingItem) : null
const fabric = !isClothing ? (props.item as Fabric) : null

// Local state for fabric meter selector
const fabricMeters = ref(1)

function addToCart() {
  if (isClothing && clothing) {
    // Add default with first fabric
    const defaultFabricId = clothing.availableFabrics[0]
    const defaultFabric = getFabricById(defaultFabricId)!
    
    cartStore.addItem({
      id: clothing.id,
      type: 'clothing',
      name: clothing.name,
      price: clothing.basePrice,
      quantity: 1,
      fabricId: defaultFabricId,
      fabricName: defaultFabric.name,
      fabricColor: defaultFabric.colors[0].name,
    })
  } else if (fabric) {
    cartStore.addItem({
      id: fabric.id,
      type: 'fabric',
      name: fabric.name,
      price: fabric.pricePerMeter,
      quantity: 1,
      meters: fabricMeters.value,
    })
  }
}

function formatPrice(price: number) {
  return price.toLocaleString()
}
</script>

<template>
  <div class="card group bg-white border border-stone-200 rounded-3xl overflow-hidden flex flex-col">
    <!-- Image / Swatch preview -->
    <div 
      class="relative aspect-[4/3] bg-stone-100 overflow-hidden flex items-center justify-center"
      :style="fabric ? { backgroundColor: fabric.colors[0].hex } : {}"
    >
      <img 
        v-if="clothing" 
        :src="clothing.image" 
        :alt="clothing.name"
        class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
      />
      
      <div v-if="fabric" class="absolute inset-0 fabric-pattern"></div>
      <div v-if="fabric" class="text-center">
        <div class="text-xs tracking-widest text-black/50 mb-1">{{ fabric.material }} • {{ fabric.weight }}</div>
        <div class="font-medium text-lg tracking-tight text-[#1f2937]">{{ fabric.name }}</div>
      </div>

      <div class="absolute top-3 right-3 bg-white/90 text-xs px-2.5 py-px rounded font-mono tracking-tight">
        {{ isClothing ? 'READY' : 'FABRIC' }}
      </div>
    </div>

    <div class="p-5 flex-1 flex flex-col">
      <div class="flex-1">
        <div class="flex items-baseline justify-between gap-2">
          <div class="font-medium text-lg tracking-tight">{{ item.name }}</div>
          <div v-if="isClothing" class="font-mono text-sm text-right whitespace-nowrap">
            €{{ formatPrice(clothing!.basePrice) }}
          </div>
          <div v-else class="font-mono text-sm text-right whitespace-nowrap">
            €{{ formatPrice(fabric!.pricePerMeter) }}<span class="text-xs">/m</span>
          </div>
        </div>

        <div class="text-sm text-[#78716c] mt-1 leading-tight">
          {{ isClothing ? clothing!.description : fabric!.description }}
        </div>
      </div>

      <!-- Meta -->
      <div class="mt-4 flex items-center justify-between text-xs">
        <div v-if="isClothing" class="text-[#78716c]">
          {{ clothing!.category }}
        </div>
        <div v-else class="flex items-center gap-2">
          <span 
            v-for="c in fabric!.colors.slice(0,3)" 
            :key="c.hex"
            class="inline-block w-3 h-3 rounded-full border border-white ring-1 ring-stone-200"
            :style="{ backgroundColor: c.hex }"
          ></span>
          <div class="flex items-center border border-stone-200 rounded-full overflow-hidden">
            <button @click="fabricMeters > 1 && fabricMeters--" class="px-1.5 text-stone-400 hover:text-[#1f2937]">-</button>
            <input 
              v-model.number="fabricMeters" 
              type="number" 
              min="1" 
              class="w-8 text-center bg-transparent text-[10px] font-mono outline-none"
            />
            <button @click="fabricMeters++" class="px-1.5 text-stone-400 hover:text-[#1f2937]">+</button>
          </div>
          <span class="text-[#78716c]">m</span>
        </div>

        <button 
          @click="addToCart"
          class="flex items-center gap-1.5 text-[#854d0e] hover:text-[#1f2937] font-medium transition-colors active:scale-95"
        >
          <ShoppingBag class="w-3.5 h-3.5" />
          <span class="text-xs">{{ isClothing ? 'ADD' : 'ADD TO CART' }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

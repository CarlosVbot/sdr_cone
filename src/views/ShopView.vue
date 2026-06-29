<script setup lang="ts">
import { ref, computed } from 'vue'
import { fabrics, clothingItems } from '../data/products'
import ProductCard from '../components/ProductCard.vue'

const activeTab = ref<'all' | 'fabrics' | 'clothing'>('all')
const search = ref('')
const selectedMaterial = ref('All')

const materials = computed(() => {
  const set = new Set(fabrics.map(f => f.material))
  return ['All', ...Array.from(set)]
})

const filteredFabrics = computed(() => {
  let result = fabrics

  if (search.value) {
    const q = search.value.toLowerCase()
    result = result.filter(f => 
      f.name.toLowerCase().includes(q) || 
      f.material.toLowerCase().includes(q) ||
      f.description.toLowerCase().includes(q)
    )
  }
  if (selectedMaterial.value !== 'All') {
    result = result.filter(f => f.material === selectedMaterial.value)
  }
  return result
})

const filteredClothing = computed(() => {
  let result = clothingItems
  if (search.value) {
    const q = search.value.toLowerCase()
    result = result.filter(c => 
      c.name.toLowerCase().includes(q) || 
      c.description.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q)
    )
  }
  return result
})

const showFabrics = computed(() => activeTab.value === 'all' || activeTab.value === 'fabrics')
const showClothing = computed(() => activeTab.value === 'all' || activeTab.value === 'clothing')
</script>

<template>
  <div class="max-w-6xl mx-auto px-6 py-10">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-y-4 mb-8">
      <div>
        <div class="uppercase tracking-[2px] text-xs font-medium text-[#854d0e]">THE COLLECTION</div>
        <h1 class="text-5xl tracking-[-2.5px] font-semibold text-[#1f2937]">Shop</h1>
      </div>

      <!-- Search -->
      <div class="w-full md:w-80">
        <input 
          v-model="search" 
          type="text" 
          placeholder="Search fabrics or clothing..." 
          class="w-full bg-[#fafaf9] border border-stone-200 focus:border-[#854d0e] transition-colors px-4 py-2.5 text-sm rounded-full outline-none placeholder:text-stone-400"
        />
      </div>
    </div>

    <!-- Filters -->
    <div class="flex flex-wrap items-center gap-x-2 gap-y-3 mb-8 border-b pb-4">
      <div class="flex rounded-full bg-stone-100 p-1 text-sm">
        <button 
          @click="activeTab = 'all'" 
          :class="['px-4 py-1 rounded-full transition-all', activeTab === 'all' ? 'bg-white shadow font-medium' : 'text-stone-500']"
        >All</button>
        <button 
          @click="activeTab = 'fabrics'" 
          :class="['px-4 py-1 rounded-full transition-all', activeTab === 'fabrics' ? 'bg-white shadow font-medium' : 'text-stone-500']"
        >Fabrics</button>
        <button 
          @click="activeTab = 'clothing'" 
          :class="['px-4 py-1 rounded-full transition-all', activeTab === 'clothing' ? 'bg-white shadow font-medium' : 'text-stone-500']"
        >Ready-to-Wear</button>
      </div>

      <!-- Material filter (fabrics only) -->
      <div v-if="showFabrics" class="flex items-center gap-2 text-sm pl-1">
        <span class="text-stone-500 text-xs tracking-wider ml-2">MATERIAL</span>
        <select 
          v-model="selectedMaterial" 
          class="bg-white border border-stone-200 rounded-lg px-3 py-1 text-sm focus:outline focus:outline-1 focus:outline-[#854d0e]"
        >
          <option v-for="m in materials" :key="m" :value="m">{{ m }}</option>
        </select>
      </div>

      <div class="flex-1"></div>
      <div class="text-xs text-stone-400">{{ filteredFabrics.length + filteredClothing.length }} results</div>
    </div>

    <!-- Fabrics Section -->
    <div v-if="showFabrics">
      <div class="flex items-baseline gap-3 mb-4">
        <h2 class="font-semibold text-2xl tracking-tight">Fabrics by the meter</h2>
        <span class="text-xs px-2 py-px bg-stone-100 rounded text-stone-500">Min. 1m</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-12">
        <ProductCard 
          v-for="fabric in filteredFabrics" 
          :key="fabric.id" 
          :item="fabric" 
          type="fabric" 
        />
      </div>
    </div>

    <!-- Clothing Section -->
    <div v-if="showClothing">
      <h2 class="font-semibold text-2xl tracking-tight mb-4">Ready-to-wear clothing</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <ProductCard 
          v-for="item in filteredClothing" 
          :key="item.id" 
          :item="item" 
          type="clothing" 
        />
      </div>
    </div>

    <div v-if="filteredFabrics.length === 0 && filteredClothing.length === 0" class="py-16 text-center text-stone-400">
      No items match your search.
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { fabrics, clothingItems } from '../data/products'
import ProductCard from '../components/ProductCard.vue'
</script>

<template>
  <div>
    <!-- Hero -->
    <div class="relative h-[620px] bg-[#1f2937] flex items-center">
      <div class="max-w-6xl mx-auto px-6 relative z-10 text-white">
        <div class="max-w-xl">
          <div class="uppercase tracking-[3px] text-xs mb-3 text-white/60">EST. 2021 — PARIS &amp; NEW YORK</div>
          <h1 class="text-7xl leading-[0.92] tracking-[-3.6px] font-semibold mb-6">
            Fabrics that<br>become the clothes<br>you love.
          </h1>
          <p class="max-w-md text-lg text-white/70 mb-8">
            Premium natural materials and expert craftsmanship.<br>
            Bespoke clothing made to your measurements.
          </p>
          <div class="flex gap-3">
            <RouterLink 
              to="/shop" 
              class="btn-primary inline-flex items-center justify-center px-8 py-3 rounded-full text-sm font-medium"
            >
              Browse Collection
            </RouterLink>
            <RouterLink 
              to="/custom" 
              class="inline-flex items-center justify-center px-8 py-3 rounded-full text-sm font-medium border border-white/30 hover:bg-white/5 transition-colors"
            >
              Start a Custom Order
            </RouterLink>
          </div>
        </div>
      </div>
      <div class="absolute inset-0 bg-[radial-gradient(#ffffff10_0.8px,transparent_1px)] bg-[length:4px_4px]"></div>
    </div>

    <!-- Highlights -->
    <div class="max-w-6xl mx-auto px-6 pt-16 pb-12">
      <div class="flex items-end justify-between mb-6">
        <div>
          <div class="uppercase text-xs tracking-[1.5px] text-[#854d0e] font-medium">Curated for you</div>
          <h2 class="text-4xl tracking-[-1.6px] font-semibold text-[#1f2937]">Featured fabrics</h2>
        </div>
        <RouterLink to="/shop" class="text-sm font-medium flex items-center gap-1 hover:underline">View all fabrics →</RouterLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
        <div 
          v-for="fabric in fabrics.slice(0, 6)" 
          :key="fabric.id" 
          class="group"
        >
          <RouterLink :to="`/shop`" class="block">
            <div class="aspect-[16/11] rounded-2xl overflow-hidden bg-stone-100 mb-3 relative">
              <div class="absolute inset-0 fabric-pattern" :style="{ backgroundColor: fabric.colors[0].hex }"></div>
              <div class="absolute bottom-3 right-3 px-3 py-1 text-xs rounded-full bg-white/90 font-medium">
                {{ fabric.material }}
              </div>
            </div>
            <div class="flex justify-between items-start">
              <div>
                <div class="font-medium">{{ fabric.name }}</div>
                <div class="text-sm text-[#78716c]">{{ fabric.origin }}</div>
              </div>
              <div class="font-mono text-sm tabular-nums text-right">€{{ fabric.pricePerMeter }}<span class="text-xs">/m</span></div>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>

    <!-- Ready to wear -->
    <div class="bg-[#fafaf9] py-12">
      <div class="max-w-6xl mx-auto px-6">
        <div class="flex items-end justify-between mb-6">
          <div>
            <div class="uppercase text-xs tracking-[1.5px] text-[#854d0e] font-medium">Ready to wear</div>
            <h2 class="text-4xl tracking-[-1.6px] font-semibold text-[#1f2937]">Signature pieces</h2>
          </div>
          <RouterLink to="/shop" class="text-sm font-medium flex items-center gap-1 hover:underline">Shop clothing →</RouterLink>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <ProductCard 
            v-for="item in clothingItems.slice(0, 6)" 
            :key="item.id" 
            :item="item" 
            type="clothing" 
          />
        </div>
      </div>
    </div>

    <!-- Custom CTA -->
    <div class="max-w-4xl mx-auto px-6 py-20 text-center">
      <div class="inline-block bg-[#854d0e] text-white text-xs tracking-widest px-4 py-1 rounded-full mb-4">BESPOKE</div>
      <h2 class="text-5xl tracking-[-2px] font-semibold mb-4">Design something truly yours.</h2>
      <p class="max-w-md mx-auto text-[#78716c] text-lg mb-8">
        Choose your fabric. Pick your cut. Enter your measurements.<br>
        We craft it in our atelier.
      </p>
      <RouterLink 
        to="/custom" 
        class="btn-accent inline-flex px-10 py-3.5 text-sm rounded-full font-medium"
      >
        Launch Customizer
      </RouterLink>
    </div>
  </div>
</template>

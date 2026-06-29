import type { Fabric, ClothingItem } from '../types'

export const fabrics: Fabric[] = [
  {
    id: 'f1',
    name: 'Linen Canvas',
    material: 'Linen',
    description: 'Breathable medium-weight European linen with a beautiful natural slub.',
    pricePerMeter: 38,
    colors: [
      { name: 'Natural', hex: '#EDE5D8' },
      { name: 'Oat', hex: '#C5B8A3' },
      { name: 'Charcoal', hex: '#3C3B37' },
    ],
    weight: '190gsm',
    origin: 'Italy',
  },
  {
    id: 'f2',
    name: 'Italian Cotton Poplin',
    material: 'Cotton',
    description: 'Super-fine 2-ply Egyptian cotton poplin. Crisp hand-feel with excellent drape.',
    pricePerMeter: 29,
    colors: [
      { name: 'White', hex: '#F8F7F4' },
      { name: 'Sky', hex: '#A7C3D8' },
      { name: 'Navy', hex: '#1E2C47' },
      { name: 'Sand', hex: '#C9B89E' },
    ],
    weight: '120gsm',
    origin: 'Italy',
  },
  {
    id: 'f3',
    name: 'English Wool Flannel',
    material: 'Wool',
    description: 'Soft brushed wool flannel woven in the UK. Warm and refined.',
    pricePerMeter: 65,
    colors: [
      { name: 'Charcoal', hex: '#2F3236' },
      { name: 'Grey', hex: '#5C6166' },
      { name: 'Navy', hex: '#1D2740' },
    ],
    weight: '280gsm',
    origin: 'United Kingdom',
  },
  {
    id: 'f4',
    name: 'Silk Twill',
    material: 'Silk',
    description: 'Lustrous 100% silk twill. Perfect for elegant shirts and blouses.',
    pricePerMeter: 82,
    colors: [
      { name: 'Ivory', hex: '#F5F1E7' },
      { name: 'Burgundy', hex: '#5C2534' },
      { name: 'Forest', hex: '#1F372B' },
    ],
    weight: '95gsm',
    origin: 'France',
  },
  {
    id: 'f5',
    name: 'Japanese Selvedge Denim',
    material: 'Cotton',
    description: 'Premium 14oz selvedge denim from Okayama. Beautiful fading potential.',
    pricePerMeter: 42,
    colors: [
      { name: 'Indigo', hex: '#1E2F4A' },
      { name: 'Black', hex: '#171717' },
    ],
    weight: '14oz',
    origin: 'Japan',
  },
  {
    id: 'f6',
    name: 'Twill Oxford',
    material: 'Cotton',
    description: 'Soft yet structured cotton oxford in a fine twill. Everyday essential.',
    pricePerMeter: 24,
    colors: [
      { name: 'White', hex: '#F5F4F0' },
      { name: 'Blue', hex: '#5B7088' },
      { name: 'Olive', hex: '#4F5044' },
    ],
    weight: '160gsm',
    origin: 'Portugal',
  },
]

export const clothingItems: ClothingItem[] = [
  {
    id: 'c1',
    name: 'Classic Oxford Shirt',
    category: 'Shirts',
    description: 'A wardrobe staple cut from premium oxford cloth. Single-needle construction.',
    basePrice: 145,
    image: 'https://picsum.photos/id/1011/600/700',
    availableFabrics: ['f2', 'f6'],
  },
  {
    id: 'c2',
    name: 'Relaxed Linen Shirt',
    category: 'Shirts',
    description: 'Generous cut, breathable linen shirt. Ideal for warm days and travel.',
    basePrice: 135,
    image: 'https://picsum.photos/id/1005/600/700',
    availableFabrics: ['f1'],
  },
  {
    id: 'c3',
    name: 'Tailored Wool Trousers',
    category: 'Trousers',
    description: 'Mid-rise slim trousers with side tabs and a clean hem. Half-lined.',
    basePrice: 215,
    image: 'https://picsum.photos/id/106/600/700',
    availableFabrics: ['f3', 'f6'],
  },
  {
    id: 'c4',
    name: 'Wide Leg Cotton Trousers',
    category: 'Trousers',
    description: 'Soft, relaxed wide leg with deep pleats. Made for movement.',
    basePrice: 168,
    image: 'https://picsum.photos/id/160/600/700',
    availableFabrics: ['f2', 'f5'],
  },
  {
    id: 'c5',
    name: 'Unstructured Blazer',
    category: 'Jackets',
    description: 'Lightweight unstructured blazer with a natural shoulder. Perfect layer.',
    basePrice: 365,
    image: 'https://picsum.photos/id/201/600/700',
    availableFabrics: ['f3', 'f1'],
  },
  {
    id: 'c6',
    name: 'Silk Slip Dress',
    category: 'Dresses',
    description: 'Bias-cut midi slip dress. Effortlessly elegant for any occasion.',
    basePrice: 195,
    image: 'https://picsum.photos/id/1009/600/700',
    availableFabrics: ['f4'],
  },
]

export function getFabricById(id: string): Fabric | undefined {
  return fabrics.find((f) => f.id === id)
}

export function getClothingById(id: string): ClothingItem | undefined {
  return clothingItems.find((c) => c.id === id)
}

export interface Fabric {
  id: string
  name: string
  material: string
  description: string
  pricePerMeter: number
  colors: Array<{
    name: string
    hex: string
  }>
  weight: string // e.g. "180gsm"
  origin: string
}

export interface ClothingItem {
  id: string
  name: string
  category: 'Shirts' | 'Trousers' | 'Jackets' | 'Dresses'
  description: string
  basePrice: number
  image: string
  availableFabrics: string[] // fabric ids
}

export type CartItemType = 'fabric' | 'clothing'

export interface CartItem {
  id: string // product id
  type: CartItemType
  name: string
  price: number // final unit price
  quantity: number
  // For fabric
  meters?: number
  // For clothing + fabric choice
  fabricId?: string
  fabricName?: string
  fabricColor?: string
  // Custom options
  options?: Record<string, string>
}

export interface CustomGarment {
  type: 'Shirt' | 'Trousers' | 'Blazer' | 'Dress'
  fabricId: string
  color: string
  options: {
    fit: 'Slim' | 'Regular' | 'Relaxed'
    details?: string
  }
  measurements: {
    chest?: number
    waist?: number
    length?: number
    sleeve?: number
  }
}

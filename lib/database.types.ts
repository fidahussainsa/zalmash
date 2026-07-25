export type Category = 'kitchen' | 'home_decor' | 'pets' | 'handbags' | 'skincare' | 'gift_packs'
export type PaymentMethod = 'cod' | 'meezan' | 'easypaisa' | 'jazzcash'
export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

export type Product = {
  id: string
  name: string
  slug: string
  description: string | null
  price: number
  compare_at_price: number | null
  category: Category
  image_url: string | null
  images: string[]
  stock: number
  is_active: boolean
  badge: string | null
  rating: number
  review_count: number
  created_at: string
}

export type OrderItem = {
  product_id: string
  name: string
  price: number
  quantity: number
  image_url?: string
}

export type Order = {
  id: string
  order_number: string
  customer_name: string
  customer_phone: string
  customer_email: string | null
  customer_address: string
  customer_city: string
  items: OrderItem[]
  subtotal: number
  delivery_fee: number
  total: number
  payment_method: PaymentMethod
  status: OrderStatus
  notes: string | null
  created_at: string
  updated_at: string
}

export type Lead = {
  id: string
  name: string
  phone: string
  message: string | null
  source: 'whatsapp_btn' | 'contact_form' | 'product_page' | 'cart'
  product_interest: string | null
  created_at: string
}

export type CartItem = OrderItem & { compare_at_price?: number }

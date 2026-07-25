'use client'
import { createContext, useContext, useReducer, useCallback, type ReactNode } from 'react'
import type { CartItem } from '@/lib/database.types'

type State = { items: CartItem[]; isOpen: boolean }
type Action =
  | { type: 'ADD'; payload: CartItem }
  | { type: 'REMOVE'; payload: string }
  | { type: 'QTY'; payload: { id: string; qty: number } }
  | { type: 'CLEAR' }
  | { type: 'TOGGLE' }
  | { type: 'OPEN' }
  | { type: 'CLOSE' }

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case 'ADD': {
      const ex = s.items.find(i => i.product_id === a.payload.product_id)
      return ex
        ? { ...s, items: s.items.map(i => i.product_id === a.payload.product_id ? { ...i, quantity: i.quantity + 1 } : i), isOpen: true }
        : { ...s, items: [...s.items, a.payload], isOpen: true }
    }
    case 'REMOVE': return { ...s, items: s.items.filter(i => i.product_id !== a.payload) }
    case 'QTY': return { ...s, items: s.items.map(i => i.product_id === a.payload.id ? { ...i, quantity: a.payload.qty } : i).filter(i => i.quantity > 0) }
    case 'CLEAR': return { ...s, items: [] }
    case 'TOGGLE': return { ...s, isOpen: !s.isOpen }
    case 'OPEN': return { ...s, isOpen: true }
    case 'CLOSE': return { ...s, isOpen: false }
    default: return s
  }
}

type Ctx = {
  items: CartItem[]; isOpen: boolean; count: number; total: number
  addItem: (i: CartItem) => void; removeItem: (id: string) => void
  updateQty: (id: string, qty: number) => void; clearCart: () => void
  toggleCart: () => void; openCart: () => void; closeCart: () => void
}
const CartCtx = createContext<Ctx | null>(null)
export const useCart = () => { const c = useContext(CartCtx); if (!c) throw new Error('No CartProvider'); return c }

export default function CartProvider({ children }: { children: ReactNode }) {
  const [s, dispatch] = useReducer(reducer, { items: [], isOpen: false })
  const count = s.items.reduce((a, i) => a + i.quantity, 0)
  const total = s.items.reduce((a, i) => a + i.price * i.quantity, 0)
  const addItem = useCallback((i: CartItem) => dispatch({ type: 'ADD', payload: i }), [])
  const removeItem = useCallback((id: string) => dispatch({ type: 'REMOVE', payload: id }), [])
  const updateQty = useCallback((id: string, qty: number) => dispatch({ type: 'QTY', payload: { id, qty } }), [])
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR' }), [])
  const toggleCart = useCallback(() => dispatch({ type: 'TOGGLE' }), [])
  const openCart = useCallback(() => dispatch({ type: 'OPEN' }), [])
  const closeCart = useCallback(() => dispatch({ type: 'CLOSE' }), [])
  return (
    <CartCtx.Provider value={{ items: s.items, isOpen: s.isOpen, count, total, addItem, removeItem, updateQty, clearCart, toggleCart, openCart, closeCart }}>
      {children}
    </CartCtx.Provider>
  )
}

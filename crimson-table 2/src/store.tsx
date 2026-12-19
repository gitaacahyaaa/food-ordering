import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react'
import { FOODS, TOPPINGS } from './data'
export type CartLine = { key: string; id: number; size: 0 | 1; tops: string[]; note: string; qty: number }
export type Mode = 'delivery' | 'pickup'
export type Order = { id: string; lines: CartLine[]; total: number; mode: Mode; name: string; address: string; slot: string; pay: string; at: number }
const load = <T,>(k: string, d: T): T => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d } catch { return d } }
export const food = (id: number) => FOODS.find(f => f.id === id)!
export const unit = (l: Pick<CartLine, 'id' | 'size' | 'tops'>) => { const f = food(l.id); return f.price + (l.size ? f.upsize : 0) + l.tops.reduce((s, t) => s + (TOPPINGS.find(x => x.name === t)?.price || 0), 0) }
export const FEE = 10000
export const PROMOS: Record<string, string> = { CRIMSON20: '20% off (max IDR 30,000)', FREEDELIVERY: 'Free delivery' }
export const totals = (lines: CartLine[], promo: string, mode: Mode) => {
  const sub = lines.reduce((s, l) => s + unit(l) * l.qty, 0)
  const disc = promo === 'CRIMSON20' ? Math.min(sub * 0.2, 30000) : 0
  const fee = mode === 'pickup' || promo === 'FREEDELIVERY' || !lines.length ? 0 : FEE
  return { sub, disc, fee, total: sub - disc + fee }
}
type Ctx = {
  lines: CartLine[]; count: number; add: (l: Omit<CartLine, 'key'>) => void; setQty: (k: string, d: number) => void; remove: (k: string) => void; clear: () => void
  favs: number[]; toggleFav: (id: number) => void; orders: Order[]; addOrder: (o: Order) => void; recent: number[]; seen: (id: number) => void
  toast: (m: string) => void; toasts: { id: number; m: string }[]; cartOpen: boolean; setCartOpen: (b: boolean) => void; promo: string; applyPromo: (c: string) => boolean; clearPromo: () => void
}
const C = createContext<Ctx>(null!)
export const useStore = () => useContext(C)
export function Provider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => load('crimson.cart', []))
  const [favs, setFavs] = useState<number[]>(() => load('crimson.favs', []))
  const [orders, setOrders] = useState<Order[]>(() => load('crimson.orders', []))
  const [recent, setRecent] = useState<number[]>(() => load('crimson.recent', []))
  const [promo, setPromo] = useState<string>(() => load('crimson.promo', ''))
  const [toasts, setToasts] = useState<{ id: number; m: string }[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  useEffect(() => { localStorage.setItem('crimson.cart', JSON.stringify(lines)) }, [lines])
  useEffect(() => { localStorage.setItem('crimson.favs', JSON.stringify(favs)) }, [favs])
  useEffect(() => { localStorage.setItem('crimson.orders', JSON.stringify(orders)) }, [orders])
  useEffect(() => { localStorage.setItem('crimson.recent', JSON.stringify(recent)) }, [recent])
  useEffect(() => { localStorage.setItem('crimson.promo', JSON.stringify(promo)) }, [promo])
  const toast = useCallback((m: string) => { const id = Date.now() + Math.random(); setToasts(t => [...t, { id, m }]); setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 2600) }, [])
  const add: Ctx['add'] = l => setLines(ls => {
    const key = [l.id, l.size, [...l.tops].sort().join(','), l.note].join('|')
    return ls.some(x => x.key === key) ? ls.map(x => x.key === key ? { ...x, qty: x.qty + l.qty } : x) : [...ls, { ...l, key }]
  })
  const value: Ctx = {
    lines, count: lines.reduce((s, l) => s + l.qty, 0), add, favs, orders, recent, toast, toasts, cartOpen, setCartOpen, promo,
    setQty: (k, d) => setLines(ls => ls.map(l => l.key === k ? { ...l, qty: Math.max(1, l.qty + d) } : l)),
    remove: k => setLines(ls => ls.filter(l => l.key !== k)),
    clear: () => { setLines([]); setPromo('') },
    toggleFav: id => { setFavs(f => f.includes(id) ? f.filter(x => x !== id) : [...f, id]) },
    addOrder: o => setOrders(os => [o, ...os]),
    seen: id => setRecent(r => [id, ...r.filter(x => x !== id)].slice(0, 6)),
    applyPromo: c => { const code = c.trim().toUpperCase(); if (PROMOS[code]) { setPromo(code); return true } return false },
    clearPromo: () => setPromo(''),
  }
  return <C.Provider value={value}>{children}</C.Provider>
}

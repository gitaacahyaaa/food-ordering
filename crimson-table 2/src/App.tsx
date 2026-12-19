import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import FoodModal from './components/FoodModal'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Nav, { View } from './components/Nav'
import Tracking from './components/Tracking'
import { BRAND, Food } from './data'
import { useStore } from './store'
export default function App() {
  const [view, setView] = useState<View>('home')
  const [q, setQ] = useState('')
  const [sel, setSel] = useState<Food | null>(null)
  const [trackId, setTrackId] = useState<string>()
  const { toasts, seen } = useStore()
  const scrollMenu = () => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
  const go = (v: View, anchor?: string) => {
    setView(v)
    setTimeout(() => anchor ? document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' }) : window.scrollTo({ top: 0 }), 60)
  }
  const open = (f: Food) => { seen(f.id); setSel(f) }
  return (
    <div className="min-h-screen">
      <Nav view={view} go={go} />
      <AnimatePresence mode="wait">
        <motion.main key={view} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
          {view === 'home' && <><Hero q={q} setQ={setQ} explore={scrollMenu} /><Menu q={q} open={open} />
            <footer className="bg-black/30 py-12 text-center px-4"><div className="font-display font-bold text-4xl">{BRAND}</div><p className="opacity-60 mt-2 text-sm">Portfolio project · demo data · payments not integrated</p></footer></>}
          {view === 'checkout' && <Checkout back={() => go('home', 'menu')} done={id => { setTrackId(id); go('tracking') }} />}
          {view === 'tracking' && <Tracking id={trackId} pick={setTrackId} back={() => go('home', 'menu')} />}
        </motion.main>
      </AnimatePresence>
      <Cart checkout={() => go('checkout')} />
      <AnimatePresence>{sel && <FoodModal f={sel} close={() => setSel(null)} />}</AnimatePresence>
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[80] flex flex-col gap-2 items-center pointer-events-none" aria-live="polite">
        <AnimatePresence>{toasts.map(t => <motion.div key={t.id} layout initial={{ opacity: 0, y: 30, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10 }} className="bg-white text-ink rounded-full px-5 py-3 text-sm font-medium shadow-xl">{t.m}</motion.div>)}</AnimatePresence>
      </div>
    </div>
  )
}

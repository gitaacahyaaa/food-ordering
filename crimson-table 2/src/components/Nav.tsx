import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { Heart, Menu, ShoppingBasket, X } from 'lucide-react'
import { useState } from 'react'
import { BRAND } from '../data'
import { useStore } from '../store'
export type View = 'home' | 'checkout' | 'tracking'
export default function Nav({ view, go }: { view: View; go: (v: View, anchor?: string) => void }) {
  const { count, setCartOpen, favs } = useStore()
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const w = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  const links: [string, () => void][] = [['Menu', () => go('home', 'menu')], ['Track Order', () => go('tracking')]]
  return (
    <>
      <motion.div style={{ scaleX: w }} className="fixed top-0 left-0 right-0 h-1 bg-sun origin-left z-[60]" />
      <header className="fixed top-3 inset-x-3 md:inset-x-6 z-50">
        <div className="mx-auto max-w-7xl flex items-center justify-between rounded-full bg-wine/80 backdrop-blur-md border border-white/15 pl-5 pr-2 py-2">
          <button onClick={() => go('home')} className="font-display font-bold text-xl md:text-2xl tracking-wide">{BRAND}</button>
          <nav className="hidden md:flex gap-8 text-sm font-bold tracking-wider uppercase">
            {links.map(([l, fn]) => <button key={l} onClick={fn} className="relative group">{l}<span className="absolute left-0 -bottom-1 h-0.5 w-full bg-sun origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" /></button>)}
          </nav>
          <div className="flex items-center gap-1">
            <span className="hidden sm:flex items-center gap-1 text-sm px-3" aria-label="Favorites"><Heart size={16} />{favs.length}</span>
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => setCartOpen(true)} aria-label="Open basket" className="relative border border-white/60 rounded-full p-2.5">
              <ShoppingBasket size={18} />
              <AnimatePresence>{count > 0 && <motion.span key={count} initial={{ scale: 0.4 }} animate={{ scale: 1 }} className="absolute -top-1.5 -right-1.5 bg-sun text-ink text-[11px] font-bold min-w-5 h-5 px-1 rounded-full grid place-items-center">{count}</motion.span>}</AnimatePresence>
            </motion.button>
            <button className="md:hidden p-2.5" aria-label="Menu" onClick={() => setOpen(o => !o)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="md:hidden mt-2 rounded-3xl bg-wine/95 backdrop-blur p-4 border border-white/15">
              {[['Home', () => go('home')] as [string, () => void], ...links].map(([l, fn]) => <button key={l} onClick={() => { setOpen(false); fn() }} className={`block w-full text-left py-3 font-display text-2xl font-bold ${l === 'Track Order' && view === 'tracking' ? 'text-sun' : ''}`}>{l}</button>)}
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}

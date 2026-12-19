import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBasket, Tag, Trash2, X } from 'lucide-react'
import { useState } from 'react'
import { rp } from '../data'
import { PROMOS, food, totals, unit, useStore } from '../store'
import { Empty, Plate } from './ui'
export default function Cart({ checkout }: { checkout: () => void }) {
  const { cartOpen, setCartOpen, lines, setQty, remove, promo, applyPromo, clearPromo, toast } = useStore()
  const [code, setCode] = useState('')
  const t = totals(lines, promo, 'delivery')
  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div className="fixed inset-0 bg-ink/50 z-[65]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)} />
          <motion.aside role="dialog" aria-label="Basket" className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-cream text-ink z-[66] flex flex-col" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 300 }}>
            <div className="flex items-center justify-between p-5 border-b border-ink/10"><h2 className="font-display font-bold text-2xl">Your basket</h2><button onClick={() => setCartOpen(false)} aria-label="Close" className="p-2"><X /></button></div>
            {!lines.length ? <Empty icon={<ShoppingBasket size={32} />} title="Your basket is empty" text="Add something delicious from the menu."><button onClick={() => setCartOpen(false)} className="mt-5 bg-tomato text-white font-bold rounded-full px-6 py-3">Browse menu</button></Empty> : (
              <>
                <div className="flex-1 overflow-y-auto p-5 space-y-3">
                  <AnimatePresence initial={false}>
                    {lines.map(l => { const f = food(l.id); return (
                      <motion.div layout key={l.key} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60, height: 0 }} className="flex gap-3 bg-paper rounded-3xl p-3">
                        <Plate f={f} className="w-16 h-16 shrink-0" emoji="text-3xl" />
                        <div className="flex-1 min-w-0">
                          <div className="font-bold leading-tight">{f.name}</div>
                          <div className="text-xs text-ink/60">{food(l.id).upsize ? (l.size ? 'Large' : 'Regular') : 'Standard'}{l.tops.length ? ' · ' + l.tops.join(', ') : ''}{l.note ? ` · “${l.note}”` : ''}</div>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-1 bg-cream rounded-full"><button aria-label="Decrease" onClick={() => setQty(l.key, -1)} className="p-1.5"><Minus size={14} /></button><span className="w-5 text-center text-sm font-bold">{l.qty}</span><button aria-label="Increase" onClick={() => setQty(l.key, 1)} className="p-1.5"><Plus size={14} /></button></div>
                            <span className="font-bold">{rp(unit(l) * l.qty)}</span>
                          </div>
                        </div>
                        <button aria-label="Remove" onClick={() => remove(l.key)} className="text-ink/40 hover:text-tomato self-start p-1"><Trash2 size={16} /></button>
                      </motion.div>) })}
                  </AnimatePresence>
                </div>
                <div className="p-5 border-t border-ink/10 bg-paper text-ink space-y-3">
                  {promo ? <div className="flex items-center justify-between bg-sun/30 rounded-2xl px-4 py-2 text-sm"><span className="flex items-center gap-2 font-bold"><Tag size={14} />{promo} · {PROMOS[promo]}</span><button onClick={clearPromo} aria-label="Remove promo"><X size={14} /></button></div> : (
                    <form onSubmit={e => { e.preventDefault(); applyPromo(code) ? toast('Promo applied') : toast('Invalid promo code'); setCode('') }} className="flex gap-2"><input value={code} onChange={e => setCode(e.target.value)} placeholder="Promo code" className="flex-1 rounded-full border border-ink/15 px-4 py-2 uppercase" /><button className="bg-ink text-cream rounded-full px-5 font-bold">Apply</button></form>
                  )}
                  <div className="text-sm space-y-1">
                    <div className="flex justify-between"><span>Subtotal</span><span>{rp(t.sub)}</span></div>
                    {t.disc > 0 && <div className="flex justify-between text-green-700"><span>Discount</span><span>−{rp(t.disc)}</span></div>}
                    <div className="flex justify-between"><span>Delivery <span className="text-ink/50">(free for pickup)</span></span><span>{t.fee ? rp(t.fee) : 'Free'}</span></div>
                    <div className="flex justify-between font-display font-bold text-xl pt-1"><span>Total</span><span>{rp(t.total)}</span></div>
                  </div>
                  <motion.button whileTap={{ scale: 0.97 }} onClick={() => { setCartOpen(false); checkout() }} className="w-full bg-tomato text-white font-bold rounded-full py-4">Continue to checkout</motion.button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

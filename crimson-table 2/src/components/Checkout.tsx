import { AnimatePresence, motion } from 'framer-motion'
import { Bike, Check, ShoppingBasket, Store } from 'lucide-react'
import { useState } from 'react'
import { rp } from '../data'
import { Mode, food, totals, unit, useStore } from '../store'
import { Empty } from './ui'
const SLOTS = ['As soon as possible (30–40 min)', 'Today 12:00', 'Today 13:00', 'Today 18:00', 'Today 19:00']
const PAYS = ['Pay on delivery (cash)', 'Bank transfer on arrival']
export default function Checkout({ done, back }: { done: (id: string) => void; back: () => void }) {
  const { lines, promo, addOrder, clear, toast } = useStore()
  const [step, setStep] = useState(0), [dir, setDir] = useState(1)
  const [f, setF] = useState({ name: '', phone: '', address: '', mode: 'delivery' as Mode, slot: SLOTS[0], pay: PAYS[0] })
  const [err, setErr] = useState<Record<string, string>>({})
  const t = totals(lines, promo, f.mode)
  const set = (k: string, v: string) => setF(s => ({ ...s, [k]: v }))
  if (!lines.length) return <div className="pt-36 max-w-xl mx-auto"><Empty icon={<ShoppingBasket size={32} />} title="Nothing to check out" text="Add a few dishes to your basket first."><button onClick={back} className="mt-5 bg-tomato text-white font-bold rounded-full px-6 py-3">Browse menu</button></Empty></div>
  const validate = () => {
    const e: Record<string, string> = {}
    if (step === 0) {
      if (f.name.trim().length < 2) e.name = 'Please enter your name'
      if (!/^(\+62|0)8\d{7,12}$/.test(f.phone.replace(/[\s-]/g, ''))) e.phone = 'Enter a valid phone number (e.g. 081234567890)'
      if (f.mode === 'delivery' && f.address.trim().length < 10) e.address = 'Please enter a full address (10+ characters)'
    }
    setErr(e); return !Object.keys(e).length
  }
  const next = () => { if (validate()) { setDir(1); setStep(s => s + 1) } }
  const prev = () => { setDir(-1); setStep(s => s - 1) }
  const place = () => {
    const id = 'LHP-' + Math.random().toString(36).slice(2, 7).toUpperCase()
    addOrder({ id, lines, total: t.total, mode: f.mode, name: f.name, address: f.address, slot: f.slot, pay: f.pay, at: Date.now() })
    clear(); toast('Order placed'); done(id)
  }
  const field = (k: 'name' | 'phone' | 'address', label: string, ph: string) => (
    <label className="block font-bold text-sm">{label}
      {k === 'address' ? <textarea rows={3} value={f[k]} onChange={e => set(k, e.target.value)} placeholder={ph} className="mt-1 w-full rounded-2xl border border-ink/15 p-3 font-normal bg-white text-ink" /> : <input value={f[k]} onChange={e => set(k, e.target.value)} placeholder={ph} className="mt-1 w-full rounded-2xl border border-ink/15 p-3 font-normal bg-white text-ink" />}
      {err[k] && <motion.span initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="block text-sun text-xs mt-1 font-medium">{err[k]}</motion.span>}
    </label>
  )
  const opt = (on: boolean) => `rounded-2xl border-2 p-4 text-left transition ${on ? 'border-sun bg-white/15' : 'border-white/20 bg-white/10'}`
  return (
    <div className="pt-32 pb-20 max-w-5xl mx-auto px-5 grid lg:grid-cols-[1.3fr_1fr] gap-8">
      <div>
        <h1 className="font-display font-bold text-5xl">Checkout</h1>
        <div className="flex gap-2 mt-5">{['Details', 'Delivery', 'Review'].map((s, i) => <div key={s} className="flex-1"><div className="h-1.5 rounded bg-white/20 overflow-hidden"><motion.div className="h-full bg-sun" animate={{ width: i <= step ? '100%' : '0%' }} /></div><div className={`text-xs mt-1 font-bold ${i <= step ? '' : 'opacity-50'}`}>{s}</div></div>)}</div>
        <div className="relative mt-6 overflow-hidden">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={step} custom={dir} initial={{ opacity: 0, x: 40 * dir }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 * dir }} transition={{ duration: 0.25 }} className="space-y-4">
              {step === 0 && <>
                <div className="grid grid-cols-2 gap-3">
                  <button onClick={() => set('mode', 'delivery')} className={opt(f.mode === 'delivery')}><Bike className="mb-1" /><div className="font-bold">Delivery</div><div className="text-xs opacity-70">Delivery fee IDR 10,000</div></button>
                  <button onClick={() => set('mode', 'pickup')} className={opt(f.mode === 'pickup')}><Store className="mb-1" /><div className="font-bold">Pickup</div><div className="text-xs opacity-70">Free</div></button>
                </div>
                {field('name', 'Full name', 'Recipient name')}{field('phone', 'Phone number', '08xxxxxxxxxx')}
                {f.mode === 'delivery' && field('address', 'Delivery address', 'Street, number, landmark')}
              </>}
              {step === 1 && <>
                <div className="font-bold">{f.mode === 'delivery' ? 'Delivery' : 'Pickup'} time</div>
                <div className="grid sm:grid-cols-2 gap-2">{SLOTS.map(s => <button key={s} onClick={() => set('slot', s)} className={opt(f.slot === s)}>{s}</button>)}</div>
                <div className="font-bold pt-2">Payment method</div>
                <div className="grid gap-2">{PAYS.map(s => <button key={s} onClick={() => set('pay', s)} className={opt(f.pay === s)}>{s}</button>)}</div>
                <p className="text-xs opacity-70">Note: no payment gateway is connected. You pay when your order arrives.</p>
              </>}
              {step === 2 && <div className="bg-paper text-ink rounded-3xl p-5 space-y-2 text-sm">
                <div className="font-display font-bold text-xl">Review your order</div>
                <div><b>{f.name}</b> · {f.phone}</div><div>{f.mode === 'delivery' ? f.address : 'Pickup at the restaurant'}</div><div>{f.slot}</div><div>{f.pay}</div>
              </div>}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex gap-3 mt-6">
          {step > 0 && <button onClick={prev} className="rounded-full border-2 border-white px-6 py-3 font-bold">Back</button>}
          <motion.button whileTap={{ scale: 0.96 }} onClick={step < 2 ? next : place} className="flex-1 bg-white text-tomato rounded-full py-4 font-bold">{step < 2 ? 'Continue' : <span className="inline-flex items-center gap-2"><Check size={18} />Place order · {rp(t.total)}</span>}</motion.button>
        </div>
      </div>
      <aside className="bg-paper text-ink rounded-[2rem] p-6 h-fit lg:sticky lg:top-28">
        <div className="font-display font-bold text-xl mb-3">Order summary</div>
        <div className="space-y-2 text-sm">{lines.map(l => <div key={l.key} className="flex justify-between gap-3"><span>{l.qty}× {food(l.id).name}{l.size ? ' (L)' : ''}</span><span>{rp(unit(l) * l.qty)}</span></div>)}</div>
        <div className="border-t border-ink/10 mt-4 pt-3 text-sm space-y-1">
          <div className="flex justify-between"><span>Subtotal</span><span>{rp(t.sub)}</span></div>
          {t.disc > 0 && <div className="flex justify-between text-green-700"><span>Discount {promo}</span><span>−{rp(t.disc)}</span></div>}
          <div className="flex justify-between"><span>Delivery</span><span>{t.fee ? rp(t.fee) : 'Free'}</span></div>
          <div className="flex justify-between font-display font-bold text-xl pt-1"><span>Total</span><span>{rp(t.total)}</span></div>
        </div>
      </aside>
    </div>
  )
}

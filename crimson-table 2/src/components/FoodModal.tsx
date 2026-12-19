import { motion } from 'framer-motion'
import { Check, Clock, Minus, Plus, X } from 'lucide-react'
import { useState } from 'react'
import { Food, TOPPINGS, rp } from '../data'
import { unit, useStore } from '../store'
import { Rating } from './ui'
export default function FoodModal({ f, close }: { f: Food; close: () => void }) {
  const { add, toast } = useStore()
  const [size, setSize] = useState<0 | 1>(0), [tops, setTops] = useState<string[]>([]), [note, setNote] = useState(''), [qty, setQty] = useState(1), [done, setDone] = useState(false)
  const total = unit({ id: f.id, size, tops }) * qty
  const submit = () => { add({ id: f.id, size, tops, note: note.trim(), qty }); setDone(true); toast(`${qty} × ${f.name} added`); setTimeout(close, 700) }
  return (
    <motion.div className="fixed inset-0 z-[70] flex items-end md:items-center justify-center bg-black/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
      <motion.div role="dialog" aria-label={f.name} onClick={e => e.stopPropagation()} initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }} transition={{ type: 'spring', damping: 28, stiffness: 280 }}
        className="relative bg-cream text-ink w-full md:max-w-4xl max-h-[92vh] overflow-y-auto rounded-t-[2rem] md:rounded-[2rem] grid md:grid-cols-2">
        <button onClick={close} aria-label="Close" className="absolute right-4 top-4 z-10 bg-white rounded-full p-2 shadow"><X size={18} /></button>
        <div role="img" aria-label={f.name} className="w-full h-64 md:h-full grid place-items-center bg-[#F4E9DC] text-8xl">
          {(['🍕', '🍝', '🍝', '🍜', '🍣', '🍙', '🥐', '🥐', '🥪', '🌯', '🥤', '🥮'][f.id - 1] || '🍽️')}
        </div>
        <div className="p-6 md:p-8">
          <h2 className="font-display font-bold text-3xl leading-tight">{f.name}</h2>
          <div className="flex items-center gap-4 mt-2 text-sm"><Rating v={f.rating} /><span className="flex items-center gap-1"><Clock size={14} />about {f.time} min</span></div>
          <p className="mt-3 text-ink/70">{f.desc}</p>
          {f.upsize > 0 && <>
            <div className="mt-5 font-bold">Size</div>
            <div className="grid grid-cols-2 gap-2 mt-2">{(['Regular', 'Large'] as const).map((s, i) => <button key={s} onClick={() => setSize(i as 0 | 1)} className={`rounded-2xl border-2 p-3 text-left transition ${size === i ? 'border-tomato bg-tomato/10' : 'border-ink/10 bg-white'}`}><div className="font-bold">{s}</div><div className="text-sm text-ink/60">{i ? `+${rp(f.upsize)}` : 'Standard'}</div></button>)}</div></>}
          <div className="mt-5 font-bold">Extras</div>
          <div className="flex flex-wrap gap-2 mt-2">{TOPPINGS.map(t => { const on = tops.includes(t.name); return <button key={t.name} onClick={() => setTops(on ? tops.filter(x => x !== t.name) : [...tops, t.name])} className={`rounded-full border-2 px-4 py-2 text-sm font-medium transition ${on ? 'bg-tomato text-white border-tomato' : 'border-ink/15 bg-white'}`}>{t.name} +{rp(t.price)}</button> })}</div>
          <label className="block mt-5 font-bold">Special instructions<textarea value={note} onChange={e => setNote(e.target.value)} maxLength={120} placeholder="e.g. no onions, sauce on the side" className="mt-2 w-full rounded-2xl border border-ink/15 p-3 font-normal bg-white" rows={2} /></label>
          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center gap-2 bg-white rounded-full p-1">
              <button aria-label="Decrease" onClick={() => setQty(q => Math.max(1, q - 1))} className="p-2"><Minus size={16} /></button><span className="w-6 text-center font-bold">{qty}</span><button aria-label="Increase" onClick={() => setQty(q => Math.min(20, q + 1))} className="p-2"><Plus size={16} /></button>
            </div>
            <motion.button whileTap={{ scale: 0.96 }} onClick={submit} disabled={done} className={`flex-1 rounded-full py-4 font-bold text-white transition-colors text-sm md:text-base ${done ? 'bg-green-600' : 'bg-tomato'}`}>
              {done ? <span className="inline-flex items-center gap-2"><Check size={18} />Added</span> : `Add to basket · ${rp(total)}`}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

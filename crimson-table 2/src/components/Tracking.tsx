import { motion } from 'framer-motion'
import { Bike, ChefHat, Check, PackageCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { rp } from '../data'
import { food, useStore } from '../store'
import { Empty } from './ui'
const STEP_MS = 10000 // demo: pindah tahap tiap 10 detik
export default function Tracking({ id, pick, back }: { id?: string; pick: (id: string) => void; back: () => void }) {
  const { orders } = useStore()
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const o = orders.find(x => x.id === id) || orders[0]
  if (!o) return <div className="pt-36 max-w-xl mx-auto"><Empty icon={<Bike size={32} />} title="No orders yet" text="Your orders will show up here with live status."><button onClick={back} className="mt-5 bg-tomato text-white font-bold rounded-full px-6 py-3">Order now</button></Empty></div>
  const stage = Math.min(3, Math.floor((now - o.at) / STEP_MS))
  const pk = o.mode === 'pickup'
  const steps = [
    { t: 'Order received', d: 'The kitchen has your order', I: Check },
    { t: 'Preparing your food', d: 'Our chefs are cooking it fresh', I: ChefHat },
    { t: pk ? 'Ready for pickup' : 'On the way', d: pk ? 'Show your order code at the counter' : 'Your courier is heading to you', I: Bike },
    { t: pk ? 'Picked up' : 'Delivered', d: 'Enjoy your meal!', I: PackageCheck },
  ]
  return (
    <div className="pt-32 pb-20 max-w-3xl mx-auto px-5">
      <div className="text-sm font-bold text-sun">ORDER CODE</div>
      <h1 className="font-display font-bold text-5xl">{o.id}</h1>
      <p className="opacity-70 mt-1">{o.name} · {o.slot} · {rp(o.total)} · {o.pay}</p>
      <div className="mt-8 bg-paper text-ink rounded-[2rem] p-6 md:p-8">
        <div className="relative">
          <div className="absolute left-5 top-5 bottom-5 w-1 bg-ink/10 rounded" />
          <motion.div className="absolute left-5 top-5 w-1 bg-tomato rounded" initial={{ height: 0 }} animate={{ height: `${(stage / 3) * 100}%` }} style={{ maxHeight: 'calc(100% - 2.5rem)' }} transition={{ duration: 0.8 }} />
          <div className="space-y-8 relative">
            {steps.map((s, i) => (
              <div key={s.t} className="flex gap-4 items-center">
                <div className={`w-11 h-11 rounded-full grid place-items-center shrink-0 ${i <= stage ? 'bg-tomato text-white' : 'bg-ink/10 text-ink/30'}`}><s.I size={20} /></div>
                <div className={i <= stage ? '' : 'opacity-40'}><div className="font-bold">{s.t}</div><div className="text-sm text-ink/60">{s.d}</div></div>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs text-ink/50 mt-6">Status is simulated (advances every 10 seconds) because there is no backend yet.</p>
      </div>
      <div className="mt-8 font-display font-bold text-2xl">Order history</div>
      <div className="mt-3 space-y-2">{orders.map(x => (
        <button key={x.id} onClick={() => pick(x.id)} className={`w-full text-left rounded-2xl p-4 border-2 transition text-ink ${x.id === o.id ? 'border-sun bg-paper' : 'border-transparent bg-paper/80'}`}>
          <div className="flex justify-between font-bold"><span>{x.id}</span><span>{rp(x.total)}</span></div>
          <div className="text-sm text-ink/60">{new Date(x.at).toLocaleString('en-US')} · {x.lines.map(l => `${l.qty}× ${food(l.id).name}`).join(', ')}</div>
        </button>))}</div>
    </div>
  )
}

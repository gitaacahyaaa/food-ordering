import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { Arrow } from './ui'
export default function Hero({ q, setQ, explore }: { q: string; setQ: (s: string) => void; explore: () => void }) {
  return (
    <section className="px-3 md:px-6 pt-20 md:pt-24">
      <div className="relative max-w-7xl mx-auto rounded-[1.75rem] md:rounded-[2.5rem] overflow-hidden min-h-[600px] md:min-h-[680px] flex items-end md:items-center">
        <img src="/hero.jpg" alt="A table of pizza, pasta, sushi and fresh croissants" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-wine/70 md:bg-transparent md:bg-gradient-to-r md:from-wine/95 md:via-wine/75 md:to-wine/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-wine/90 via-transparent to-transparent md:hidden" />
        <div className="relative px-6 md:px-14 py-12 max-w-2xl">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="inline-block border border-white/40 rounded-full px-4 py-1.5 text-xs font-bold tracking-widest uppercase">Open daily · 11:00 – 22:00</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }} className="font-display font-bold text-[clamp(2.8rem,9vw,6.5rem)] leading-[.95] mt-5">Fresh food,<br />made to order</motion.h1>
          <p className="mt-5 text-base md:text-lg text-white/85 max-w-md">Wood-fired pizza, handmade pasta, sushi and warm pastries from our kitchen, delivered or ready for pickup.</p>
          <form onSubmit={e => { e.preventDefault(); explore() }} className="mt-7 flex items-center gap-2 bg-white text-ink rounded-full p-1.5 pl-5 max-w-md">
            <Search size={18} className="text-ink/50 shrink-0" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search pizza, sushi, croissant…" aria-label="Search food" className="flex-1 bg-transparent outline-none py-2 min-w-0 text-sm md:text-base" />
            <button className="bg-tomato text-white font-bold rounded-full px-5 py-2.5 text-sm">Search</button>
          </form>
          <div className="mt-5 flex flex-wrap gap-3">
            <motion.button whileTap={{ scale: 0.96 }} onClick={explore} className="flex items-center gap-4 bg-white text-ink font-bold tracking-wider uppercase text-sm rounded-full pl-6 pr-1.5 py-1.5">Explore menu <Arrow /></motion.button>
            <motion.button whileTap={{ scale: 0.96 }} onClick={() => { setQ(''); explore() }} className="border border-white/70 font-bold tracking-wider uppercase text-sm rounded-full px-6 py-3.5 hover:bg-white/10 transition">Order now</motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}

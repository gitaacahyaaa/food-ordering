import { motion, AnimatePresence } from 'framer-motion'
import { Clock, Heart, Plus, Search, SlidersHorizontal } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { CATS, FOODS, Food, rp } from '../data'
import { useStore } from '../store'
import { Empty, Plate, Rating, Skeleton } from './ui'

function Card({ f, i, open }: { f: Food; i: number; open: (f: Food) => void }) {
  const { favs, toggleFav, add, toast } = useStore()
  const fav = favs.includes(f.id)
  return (
    <motion.article layout initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: (i % 4) * 0.06, duration: 0.45 }}
      className="group relative rounded-3xl bg-paper text-ink p-3 hover:shadow-2xl transition cursor-pointer" onClick={() => open(f)}>
      <button aria-label="Toggle favorite" onClick={e => { e.stopPropagation(); toggleFav(f.id); toast(fav ? 'Removed from favorites' : `${f.name} added to favorites`) }} className="absolute right-5 top-5 z-10 bg-white/90 rounded-full p-2">
        <Heart size={17} className={fav ? 'fill-tomato text-tomato' : ''} />
      </button>
      <div className="overflow-hidden rounded-2xl aspect-square"><Plate f={f} className="w-full h-full group-hover:scale-110 transition duration-500" /></div>
      <h3 className="font-display font-bold text-lg md:text-xl mt-3 leading-tight">{f.name}</h3>
      <div className="flex items-center gap-3 mt-1 text-ink/60 text-sm"><Rating v={f.rating} /><span className="inline-flex items-center gap-1"><Clock size={14} />{f.time} min</span></div>
      <div className="flex items-center justify-between mt-3 gap-2">
        <span className="font-bold text-sm md:text-base">{rp(f.price)}</span>
        <motion.button whileTap={{ scale: 0.85 }} aria-label={`Add ${f.name}`} onClick={e => { e.stopPropagation(); add({ id: f.id, size: 0, tops: [], note: '', qty: 1 }); toast(`${f.name} added to basket`) }} className="bg-tomato text-white rounded-full p-2.5"><Plus size={18} /></motion.button>
      </div>
    </motion.article>
  )
}

export default function Menu({ q, open }: { q: string; open: (f: Food) => void }) {
  const { recent, favs, setCartOpen } = useStore()
  const [cat, setCat] = useState('All'), [sort, setSort] = useState('pop'), [max, setMax] = useState(100000), [minR, setMinR] = useState(0), [favOnly, setFavOnly] = useState(false), [loading, setLoading] = useState(true), [filt, setFilt] = useState(false)
  useEffect(() => { const t = setTimeout(() => setLoading(false), 800); return () => clearTimeout(t) }, [])
  const list = useMemo(() => {
    const r = FOODS.filter(f => (cat === 'All' || f.cat === cat) && f.price <= max && f.rating >= minR && (!favOnly || favs.includes(f.id)) && (f.name + f.desc + f.cat).toLowerCase().includes(q.toLowerCase()))
    return r.sort((a, b) => sort === 'pop' ? b.pop - a.pop : sort === 'rating' ? b.rating - a.rating : sort === 'low' ? a.price - b.price : b.price - a.price)
  }, [cat, sort, max, minR, favOnly, q, favs])
  const trending = [...FOODS].sort((a, b) => b.pop - a.pop).slice(0, 6)
  return (
    <section id="menu" className="max-w-7xl mx-auto px-4 md:px-6 py-14 md:py-20">
      <h2 className="font-display font-bold text-4xl md:text-6xl">Trending now</h2>
      <div className="flex gap-3 overflow-x-auto no-bar py-5 -mx-4 px-4 snap-x">
        {trending.map((f, i) => (
          <button key={f.id} onClick={() => open(f)} className="snap-start shrink-0 flex items-center gap-3 bg-white/10 hover:bg-white/20 transition rounded-full pr-6 p-2 text-left border border-white/15">
            <Plate f={f} className="w-16 h-16 !rounded-full" />
            <div><div className="text-xs font-bold text-sun uppercase tracking-wider">Best seller #{i + 1}</div><div className="font-bold leading-tight">{f.name}</div><div className="text-sm opacity-70">{rp(f.price)}</div></div>
          </button>
        ))}
      </div>
      <div className="my-6 rounded-3xl bg-cream text-ink p-6 md:p-8 flex flex-wrap items-center justify-between gap-4">
        <div><div className="text-xs font-bold tracking-widest text-tomato uppercase">Special offer</div><div className="font-display font-bold text-3xl md:text-4xl">Use code CRIMSON20 for 20% off</div><div className="text-ink/60 text-sm mt-1">Up to IDR 30,000. Try FREEDELIVERY for free delivery.</div></div>
        <button onClick={() => setCartOpen(true)} className="bg-tomato text-white font-bold rounded-full px-6 py-3">Apply in basket</button>
      </div>
      {recent.length > 0 && <div className="mb-6"><div className="font-bold mb-2 text-sm uppercase tracking-wider opacity-80">Recently viewed</div><div className="flex gap-2 overflow-x-auto no-bar">{recent.map(id => { const f = FOODS.find(x => x.id === id)!; return <button key={id} onClick={() => open(f)} className="shrink-0 flex items-center gap-2 bg-white/10 rounded-full pr-4 p-1 text-sm border border-white/15"><Plate f={f} className="w-9 h-9 !rounded-full" />{f.name}</button> })}</div></div>}
      <div className="flex gap-2 overflow-x-auto no-bar pb-2" role="tablist">
        {CATS.map(c => (
          <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className="relative shrink-0 rounded-full px-5 py-2.5 font-bold text-sm uppercase tracking-wider border border-white/25">
            {cat === c && <motion.span layoutId="cat" className="absolute inset-0 bg-white rounded-full" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            <span className={`relative ${cat === c ? 'text-tomato' : ''}`}>{c}</span>
          </button>
        ))}
        <button onClick={() => setFilt(f => !f)} className="ml-auto shrink-0 flex items-center gap-2 rounded-full px-5 py-2.5 font-bold text-sm uppercase tracking-wider border border-white/25"><SlidersHorizontal size={16} />Filters</button>
      </div>
      <AnimatePresence>
        {filt && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-paper text-ink rounded-3xl p-5 mt-3 text-sm font-bold">
              <label>Sort by<select value={sort} onChange={e => setSort(e.target.value)} className="block w-full mt-1 rounded-xl border p-2 font-normal"><option value="pop">Most popular</option><option value="rating">Top rated</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
              <label>Max price: {rp(max)}<input type="range" min={40000} max={100000} step={5000} value={max} onChange={e => setMax(+e.target.value)} className="block w-full mt-3 accent-[#C8102E]" /></label>
              <label>Minimum rating<select value={minR} onChange={e => setMinR(+e.target.value)} className="block w-full mt-1 rounded-xl border p-2 font-normal"><option value={0}>Any</option><option value={4.5}>4.5+</option><option value={4.8}>4.8+</option></select></label>
              <label className="flex items-center gap-2 lg:pt-6"><input type="checkbox" checked={favOnly} onChange={e => setFavOnly(e.target.checked)} className="accent-[#C8102E] w-4 h-4" />Favorites only</label>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="mt-6 text-sm opacity-70">{q && <>Results for “{q}” · </>}{loading ? 'Loading…' : `${list.length} item${list.length === 1 ? '' : 's'}`}</div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 mt-3">
        {loading ? Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} />) : list.map((f, i) => <Card key={f.id} f={f} i={i} open={open} />)}
      </div>
      {!loading && !list.length && <Empty icon={<Search size={32} />} title="Nothing found" text="Try a different keyword or relax the price and rating filters." />}
    </section>
  )
}

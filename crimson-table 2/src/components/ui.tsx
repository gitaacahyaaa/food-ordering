import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { ReactNode } from 'react'
import { Food } from '../data'
const FOOD_EMOJIS: Record<number, string> = {
  1: '🍕', 2: '🍝', 3: '🍝', 4: '🍜', 5: '🍣', 6: '🍙',
  7: '🥐', 8: '🥐', 9: '🥪', 10: '🌯', 11: '🥤', 12: '🥮',
}
export const Plate = ({ f, className = 'w-40 h-40' }: { f: Food; className?: string; emoji?: string }) => (
  <div role="img" aria-label={f.name} className={`grid place-items-center bg-[#F4E9DC] rounded-2xl text-5xl ${className}`}>
    <span>{FOOD_EMOJIS[f.id] || '🍽️'}</span>
  </div>
)
export const Rating = ({ v }: { v: number }) => <span className="inline-flex items-center gap-1 text-sm font-bold"><Star size={14} className="fill-sun text-sun" />{v.toFixed(1)}</span>
export const Skeleton = () => (
  <div className="rounded-3xl bg-paper p-3"><div className="skel w-full aspect-square rounded-2xl" /><div className="skel h-4 w-3/4 rounded mt-4" /><div className="skel h-4 w-1/2 rounded mt-2" /></div>
)
export const Empty = ({ icon, title, text, children }: { icon: ReactNode; title: string; text: string; children?: ReactNode }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-14 px-6">
    <div className="mx-auto w-20 h-20 rounded-full border border-current opacity-80 grid place-items-center">{icon}</div>
    <h3 className="font-display font-bold text-3xl mt-4">{title}</h3><p className="opacity-70 mt-1 max-w-xs mx-auto">{text}</p>{children}
  </motion.div>
)
export const Arrow = () => <span className="grid place-items-center w-9 h-9 rounded-full bg-tomato text-white">›</span>

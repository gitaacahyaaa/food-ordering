export const BRAND = 'Crimson Table'
export type Food = { id: number; name: string; desc: string; price: number; upsize: number; rating: number; time: number; cat: string; pop: number }
export const CATS = ['All', 'Mains', 'Pasta', 'Sushi', 'Bakery', 'Drinks']
export const TOPPINGS = [{ name: 'Extra cheese', price: 8000 }, { name: 'Fried egg', price: 8000 }, { name: 'Chili oil', price: 4000 }, { name: 'Avocado', price: 12000 }]
export const rp = (n: number) => 'IDR ' + Math.round(n).toLocaleString('en-US')
// Replace photos any time: public/foods/<id>.jpg (square works best)
export const FOODS: Food[] = [
  { id: 1, name: 'Pesto Veggie Pizza', desc: 'Stone-baked pizza with basil pesto, cherry tomatoes, olives and mozzarella.', price: 85000, upsize: 20000, rating: 4.9, time: 22, cat: 'Mains', pop: 1200 },
  { id: 2, name: 'Penne Arrabbiata', desc: 'Penne tossed in a spicy tomato sauce with garlic, basil and grilled halloumi.', price: 75000, upsize: 15000, rating: 4.7, time: 18, cat: 'Pasta', pop: 900 },
  { id: 3, name: 'Spaghetti Pomodoro', desc: 'Slow-cooked tomato sauce, fresh basil and a drizzle of olive oil.', price: 70000, upsize: 15000, rating: 4.6, time: 16, cat: 'Pasta', pop: 760 },
  { id: 4, name: 'Wok Black Noodles', desc: 'Black rice noodles wok-fried with tofu, mushrooms, peppers and sesame.', price: 78000, upsize: 15000, rating: 4.8, time: 20, cat: 'Mains', pop: 840 },
  { id: 5, name: 'Spicy Salmon Roll', desc: 'Eight pieces of sushi rice rolls with salmon, carrot and a light spicy mayo.', price: 88000, upsize: 25000, rating: 4.9, time: 15, cat: 'Sushi', pop: 1100 },
  { id: 6, name: 'Garden Maki Roll', desc: 'Avocado, cucumber and pickled vegetables rolled in nori, served with soy.', price: 68000, upsize: 18000, rating: 4.6, time: 14, cat: 'Sushi', pop: 640 },
  { id: 7, name: 'Butter Croissant', desc: 'Flaky, golden and baked fresh every morning with cultured butter.', price: 38000, upsize: 0, rating: 4.8, time: 8, cat: 'Bakery', pop: 980 },
  { id: 8, name: 'Golden Croissant', desc: 'Extra-crisp layers with a caramelised crust, best eaten warm.', price: 42000, upsize: 0, rating: 4.7, time: 8, cat: 'Bakery', pop: 700 },
  { id: 9, name: 'Grilled Cheese Toastie', desc: 'Thick sourdough, melted cheddar and a crisp buttery edge.', price: 55000, upsize: 12000, rating: 4.5, time: 12, cat: 'Mains', pop: 610 },
  { id: 10, name: 'Garden Breakfast Wrap', desc: 'Spinach wrap filled with scrambled egg, roasted vegetables and herb dip.', price: 62000, upsize: 12000, rating: 4.6, time: 12, cat: 'Mains', pop: 560 },
  { id: 11, name: 'Iced Oat Latte', desc: 'Double espresso, creamy oat milk, lightly sweetened, served over ice.', price: 45000, upsize: 8000, rating: 4.7, time: 6, cat: 'Drinks', pop: 880 },
  { id: 12, name: 'Cinnamon Danish', desc: 'Laminated pastry swirled with cinnamon sugar and a soft centre.', price: 40000, upsize: 0, rating: 4.5, time: 8, cat: 'Bakery', pop: 520 },
]

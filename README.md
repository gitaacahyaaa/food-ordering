# 🍽️ Crimson Table — Food Ordering Website

A modern and interactive food ordering website designed to provide a smooth and enjoyable ordering experience. Crimson Table combines an elegant restaurant-inspired interface with practical ordering features, food customization, and a responsive layout.

🌐 **Live Demo:** https://food-ordering-crimson-table.vercel.app/

## ✨ Features

- **Modern Homepage** — Restaurant landing page with an attractive hero section.
- **Food Menu** — Browse food and drinks across different categories.
- **Food Search** — Find menu items quickly using the search feature.
- **Food Customization** — Customize selected items with size options, extra toppings, and special notes.
- **Shopping Cart** — Add, remove, and adjust item quantities.
- **Favorites** — Save favorite menu items for later.
- **Promo Codes** — Apply available discount codes.
- **Checkout** — Review orders and choose delivery or pickup.
- **Order Tracking** — View order progress and order history.
- **Responsive Design** — Optimized for desktop and mobile devices.
- **Smooth Animations** — Interactive transitions and animations throughout the interface.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | Frontend library |
| TypeScript | Type safety |
| Vite | Development server and build tool |
| Tailwind CSS | Styling and responsive layout |
| Framer Motion | Animations and transitions |
| Lucide React | Interface icons |
| LocalStorage | Persisting cart, favorites, and order history |
| Vercel | Deployment and hosting |

## 🍕 Menu Categories

Crimson Table features a curated menu with several categories:

- 🍕 Mains
- 🍝 Pasta
- 🍣 Sushi
- 🥐 Bakery
- 🥤 Drinks

## 🎟️ Available Promo Codes

| Promo Code | Discount |
|---|---|
| `CRIMSON20` | 20% off (maximum IDR 30,000) |
| `FREEDELIVERY` | Free delivery |

## 🚀 Getting Started

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone <your-repository-url>
```

**2. Navigate to the project folder**

```bash
cd crimson-table
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open in your browser**

```text
http://localhost:5173
```

## 📦 Build for Production

To create an optimized production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```text
crimson-table/
├── public/
│   ├── foods/
│   └── hero.jpg
├── src/
│   ├── components/
│   │   ├── Cart.tsx
│   │   ├── Checkout.tsx
│   │   ├── FoodModal.tsx
│   │   ├── Hero.tsx
│   │   ├── Menu.tsx
│   │   ├── Nav.tsx
│   │   ├── Tracking.tsx
│   │   └── ui.tsx
│   ├── App.tsx
│   ├── data.ts
│   ├── index.css
│   ├── main.tsx
│   └── store.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 💾 Data & Storage

This project uses browser LocalStorage to preserve:

- Shopping cart items
- Favorite menu items
- Recent food views
- Promo code selection
- Order history

The application currently uses sample menu data and simulated ordering. It does not have a connected backend, online payment gateway, or real-time restaurant order processing.

## 🌐 Deployment

The website is deployed using Vercel.

**Live Website:** https://food-ordering-crimson-table.vercel.app/

---

Made with ❤️ and a passion for web development.

**Crimson Table — Good Food, Great Moments.**

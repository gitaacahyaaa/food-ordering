<div align="center">

<img src="./public/hero.jpg" alt="Crimson Table" width="100%" style="border-radius:16px" />

# 🍽️ Crimson Table

### *Good Food, Great Moments.*

A modern and interactive food ordering website with an elegant restaurant-inspired interface, food customization, and a smooth ordering experience.

<br />

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Visit_Site-9B1C31?style=for-the-badge)](https://food-ordering-crimson-table.vercel.app/)

![React](https://img.shields.io/badge/React_18-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## 📖 About

**Crimson Table** combines an elegant restaurant-inspired interface with practical ordering features: browse the menu, customize your food, apply promo codes, check out, and follow your order, all in a responsive layout with smooth animations.

<!-- Add your screenshots here -->
<!--
<div align="center">
  <img src="./screenshots/home.png" width="48%" />
  <img src="./screenshots/menu.png" width="48%" />
</div>
-->

## ✨ Features

| | Feature | Description |
|---|---|---|
| 🏠 | **Modern Homepage** | Restaurant landing page with an attractive hero section |
| 📋 | **Food Menu** | Browse food and drinks across different categories |
| 🔍 | **Food Search** | Find menu items quickly using the search feature |
| 🎛️ | **Food Customization** | Choose size, extra toppings, and add special notes |
| 🛒 | **Shopping Cart** | Add, remove, and adjust item quantities |
| ❤️ | **Favorites** | Save your favorite menu items for later |
| 🎟️ | **Promo Codes** | Apply available discount codes |
| 💳 | **Checkout** | Review your order and choose delivery or pickup |
| 📦 | **Order Tracking** | View order progress and order history |
| 📱 | **Responsive Design** | Optimized for desktop and mobile devices |
| 🎞️ | **Smooth Animations** | Interactive transitions throughout the interface |

## 🍕 Menu Categories

<div align="center">

| 🍕 Mains | 🍝 Pasta | 🍣 Sushi | 🥐 Bakery | 🥤 Drinks |
|:---:|:---:|:---:|:---:|:---:|

</div>

## 🎟️ Promo Codes

| Code | Benefit |
|:---:|---|
| `CRIMSON20` | **20% off**, up to IDR 30,000 |
| `FREEDELIVERY` | **Free delivery** |

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| ⚛️ **React 18** | Frontend library |
| 🔷 **TypeScript** | Type safety |
| ⚡ **Vite** | Development server and build tool |
| 🎨 **Tailwind CSS** | Styling and responsive layout |
| 🎬 **Framer Motion** | Animations and transitions |
| 🧩 **Lucide React** | Interface icons |
| 💾 **LocalStorage** | Persisting cart, favorites, and order history |
| ▲ **Vercel** | Deployment and hosting |

## 🚀 Getting Started

```bash
# 1. Clone the repository
git clone <your-repository-url>

# 2. Go to the project folder
cd crimson-table

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Then open **http://localhost:5173** in your browser.

### 📦 Production Build

```bash
npm run build      # create an optimized build
npm run preview    # preview the production build
```

## 📁 Project Structure

<details>
<summary><b>Click to expand</b></summary>

<br />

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

</details>

## 💾 Data & Storage

The browser's LocalStorage keeps the following data:

- 🛒 Shopping cart items
- ❤️ Favorite menu items
- 👀 Recent food views
- 🎟️ Selected promo code
- 📜 Order history

> [!NOTE]
> This project uses sample menu data and a simulated ordering flow. It has no connected backend, online payment gateway, or real-time restaurant order processing.

## 🌐 Deployment

Deployed on **Vercel**: [food-ordering-crimson-table.vercel.app](https://food-ordering-crimson-table.vercel.app/)

---

<div align="center">

Made with ❤️ and a passion for web development.

**🍽️ Crimson Table — Good Food, Great Moments.**

</div>

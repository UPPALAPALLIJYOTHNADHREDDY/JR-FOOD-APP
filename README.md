# JR FOODS: Food Ordering App

A responsive food-ordering web app built with React. Browse restaurants, search and filter, open a menu, add items to a cart and place an order.

**Live demo:** <add your Netlify link here>

## Features
- Restaurant list with search, filters (rating, pure veg, delivery time) and sorting
- Loading skeletons, error handling with retry, and empty states
- Restaurant page with a veg / non-veg menu
- Cart with quantity controls, bill details (delivery fee, GST) and order confirmation
- Cart is saved in localStorage, so it survives a page refresh
- One cart per restaurant, with a confirmation before switching
- Responsive layout for mobile and desktop

## Tech stack
React 18, Vite, React Router v6, Context API, CSS

## Run locally
```bash
npm install
npm run dev
```
Open the address shown in the terminal (usually http://localhost:5173).

## Build for production
```bash
npm run build
```

## Project structure
```
public/
  restaurants.json      mock API data
  _redirects            makes page refresh work on Netlify
src/
  components/           Header, RestaurantCard, SkeletonCard, FilterBar, MenuItem
  context/              CartContext (cart state shared across pages)
  hooks/                useRestaurants (fetch with loading and error states)
  pages/                Home, Restaurant, Cart
  utils/                price formatting
  App.jsx, main.jsx, App.css
```

## Deploy on Netlify
Build command: `npm run build`. Publish directory: `dist`.

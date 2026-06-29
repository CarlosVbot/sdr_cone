# Cône — Fabric & Custom Clothing Store

A beautiful Vue 3 web application for a premium fabric and bespoke clothing store.

## Features

- **Modern Vue 3 + Vite + TypeScript**
- **Vue Router** for navigation (Home, Shop, Custom, Cart)
- **Pinia** for cart state management with localStorage persistence
- **Tailwind CSS v4** for clean, elegant styling
- Shop experience with separate fabrics (sold by the meter) and ready-to-wear clothing
- Fully interactive **Customizer** for bespoke orders:
  - Choose garment type, fabric & color
  - Select fit style
  - Enter measurements
  - See live price calculation
- Shopping cart with quantity adjust, remove, totals
- Mock checkout flow

## Project Structure

```
src/
├── components/
│   └── ProductCard.vue
├── data/
│   └── products.ts         # Mock fabrics & clothing
├── stores/
│   └── cart.ts
├── views/
│   ├── HomeView.vue
│   ├── ShopView.vue
│   ├── CustomizerView.vue
│   └── CartView.vue
├── router/
│   └── index.ts
├── types.ts
├── App.vue                 # Navbar + layout
└── main.ts
```

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

### Available Scripts

- `npm run dev` — Start development server
- `npm run build` — Type-check + production build
- `npm run preview` — Preview production build

## Tech Highlights

- Fully typed with TypeScript
- Beautiful swatches and clean typography
- Responsive
- Persistent cart
- Easy to extend: add real checkout, auth, admin, API integration etc.

## Next Steps Ideas

- Backend integration / fake checkout using Stripe elements
- User accounts & order history
- Better fabric meter selection (slider / input)
- Size charts + measurement guide
- Wishlist
- Real product photography
- Filters on clothing (size, price range)

Built with ❤️ for beautiful clothing.

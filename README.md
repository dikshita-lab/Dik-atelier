# Dik-atelier
Dik Atelier – a premium fashion store for women's traditional &amp; western wear.

*Woven in tradition, styled for today.*

Built with Next.js (App Router) and Tailwind CSS.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

If product images don't load while developing (the server can't reach Unsplash), start with
`NEXT_IMAGE_UNOPTIMIZED=1` set to load images straight from their host.

## Editing products

All products, categories, section banners and site images live in **`src/data/products.ts`**.
Copy an existing product entry, give it a unique `id` and `slug`, and set its section, category,
price (in ₹), images and sizes. Set `isNew: true` to feature it in New Arrivals on the home page.

## Structure

| Path | What it is |
| --- | --- |
| `src/app/page.tsx` | Home page |
| `src/app/traditional`, `src/app/western` | Section listing pages (filters + sorting) |
| `src/app/product/[slug]` | Product detail page |
| `src/app/bag`, `src/app/wishlist` | Bag and wishlist (saved in the browser's localStorage) |
| `src/app/checkout` | Checkout placeholder — Razorpay to be added |
| `src/app/about`, `src/app/contact` | About and Contact |
| `src/app/shipping`, `returns`, `privacy`, `terms` | Placeholder policy pages |
| `src/lib/store.tsx` | Bag and wishlist state |
| `tailwind.config.ts` | Brand colours (ivory, ink, gold) and fonts |

## Still to do

- Razorpay payments on `/checkout`
- Connect the newsletter and contact forms to an email service
- Replace the Unsplash placeholder photos and contact details
- Final copy for the policy pages

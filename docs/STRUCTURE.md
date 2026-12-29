# ShopKart — Folder Structure (Module 1)

Multi-category e-commerce: **Fashion + Electronics + Grocery** (Amazon style).
Demo store name **ShopKart** (changeable). Currency INR (₹).
Stack: Next.js + TypeScript, Tailwind CSS, PostgreSQL + Prisma,
secure auth (Module 2), Razorpay test mode (Module 5), Cloudinary images.

```
shopkart-ecommerce/
├── docs/
│   ├── STRUCTURE.md        # ye file
│   └── SCHEMA.md           # database schema samjhaya gaya
├── prisma/
│   ├── schema.prisma       # saare models, relations, enums
│   └── seed.ts             # sample data (3 category, 12 products, coupons, banners)
├── public/                 # static files (logo, favicon)
├── src/
│   ├── app/
│   │   ├── layout.tsx      # header, footer, SEO metadata
│   │   ├── page.tsx        # HOME: hero slider, categories, featured,
│   │   │                   # new arrivals, best sellers, offers
│   │   ├── globals.css     # Tailwind + base styles
│   │   ├── loading.tsx     # loading skeleton
│   │   ├── error.tsx       # error state
│   │   └── not-found.tsx   # empty / 404 state
│   │   # Aage ke modules mein yahan aayega:
│   │   # products/  product/[slug]/  cart/  checkout/
│   │   # account/  admin/  api/ (auth, orders, payments, admin)
│   ├── components/
│   │   ├── Header.tsx      # sticky header, search, dark mode, cart
│   │   ├── HeroSlider.tsx  # auto hero slider (3 category banners)
│   │   ├── ProductCard.tsx # reusable product card
│   │   └── States.tsx      # skeleton / empty / error components
│   ├── data/
│   │   └── sample.ts       # seed-shaped sample catalogue (Module 1 demo)
│   └── lib/
│       └── prisma.ts       # Prisma client singleton
├── .env.example            # saare env variables (placeholders)
├── next.config.ts
├── tailwind.config.ts      # brand green + amber theme, dark mode class
├── tsconfig.json
└── package.json
```

## Module Roadmap
1. **Module 1 (ye wala):** Structure + schema + setup + seed + home page shell.
2. **Module 2:** Authentication — signup/login, password reset, roles
   (CUSTOMER / STAFF / ADMIN), protected routes, account pages.
3. **Module 3:** Catalogue — product listing (search, filters, sort,
   pagination), product page (zoom, variants, stock, reviews, related).
4. **Module 4:** Cart, wishlist, coupons.
5. **Module 5:** Checkout — address, shipping, Razorpay test payment
   (server-side verification), COD, order tracking, invoice.
6. **Module 6:** Admin panel — dashboard charts, products/categories/
   variants/inventory CRUD, orders, returns/refunds, customers,
   coupons, banners, reviews, role-based access.
7. **Module 7:** Polish — SEO, performance, final testing, deployment.

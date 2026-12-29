# ShopKart — Multi-Category E-Commerce (Functional Demo)

Fashion, Mobiles, Electronics, Beauty, Home, Appliances, Grocery, Toys,
Sports, Furniture aur Travel — **har category mein 216 item (200+), total
2,376 product**. Demo naam **ShopKart** (badla ja sakta hai), currency INR (₹),
Spider-Man red/navy theme, bade marketplace jaisa well-defined layout
(apna brand — kisi aur ka naam/logo/copy nahi).

Stack: Next.js 15 + TypeScript, Tailwind CSS, PostgreSQL + Prisma schema
(`prisma/schema.prisma`, `docs/SCHEMA.md`, `docs/STRUCTURE.md`).

## Abhi kya-kya kaam karta hai (demo mode, browser localStorage)

- **Header:** logo, Quick Minutes / Travel / Value Deals chips, Login dropdown
  (Sign Up, Profile, Orders, Wishlist, Rewards, Gift Cards), More dropdown
  (Become a Seller, Notifications, 24×7 Care, Dark Mode), cart badge,
  delivery location badalna, search autocomplete + trending searches,
  category icon row.
- **Home:** banner carousel (click par category), Deals of the Day countdown,
  Best Sellers / New Arrivals / Spotlight / price-band tiles (Under ₹499…),
  Top Brands, coupons copy, Recently Viewed, Recommended, SEO accordion,
  loading skeleton, sponsored (AD) cards.
- **Listing:** left filter rail (category tree, brand search + checkbox, price
  slider min/max, discount %, rating, availability, free delivery), applied
  filter chips + Clear All, "Showing 1–24 of X", sort tabs
  (Relevance/Popularity/Price/Newest/Discount), grid/list view, spec bullets,
  ShopKart Assured badge, Add to Compare, numbered pagination + NEXT,
  buying guide, empty state. Grocery par 12-minute banner.
- **Product detail (photo/naam click par har jagah se):** gallery thumbnails,
  zoom + fullscreen, wishlist/share, brand store link, rating, price/MRP/%off,
  offer stack (bank offer, EMI, coupon, exchange), seller + trust row,
  variants, quantity, delivery PIN check + date, highlights, description,
  specifications, sticky Add to Cart / Buy Now bar, Frequently Bought
  Together, Similar Products, Ratings & Reviews (aggregate scores, verified
  buyer, helpful, apna review likho), Q&A.
- **Cart:** quantity +/−, remove, save for later, delivery date, coupon
  (WELCOME10 / FREESHIP / BIGSALE20 / GROCERY5), ShopCoins, free-delivery
  progress bar, price details, sticky Place Order bar. Refresh ke baad bhi
  cart bana rehta hai (localStorage), guest cart bhi.
- **Checkout:** guest OTP demo (OTP 123456), saved/new address validation,
  order summary, COD + online payment (UPI/Card/Net Banking/Wallet/EMI/
  Gift Card/Coins — Razorpay **test mode**, asli paisa nahi katega),
  Place Order → order success page order id ke saath.
- **Orders:** My Orders, tracking (Placed → Confirmed → Shipped → Delivered),
  cancel, invoice print/download.
- **Account:** demo signup/login (pre-filled, one tap), profile, addresses,
  wishlist (move to cart), rewards/coins, gift cards khareedo, notification
  preferences, customer care, recently viewed, logout.
- **Compare:** card se Add to Compare, neeche compare bar, /compare page
  side-by-side.
- **Travel:** Flights / Hotels / Buses / Trains / Holiday Packages (216
  option), from-to-date search, sort, Book Now → checkout, My Bookings.
- **Admin (/admin):** dashboard sales chart, category counts, low-stock,
  product add/edit price/delete, order status change, coupon create,
  reviews list. Changes store par turant dikhte hain.

## Demo login

- Customer: `vikas@shopkart.in` / `shopkart123` (pre-filled)
- Admin: `admin@shopkart.in` / `admin123`
- Checkout OTP demo: `123456`

## Honest note

Ye **functional demo mode** hai: catalogue program se generate hota hai
(`src/data/catalog.ts`), cart/wishlist/orders/account browser localStorage
mein save hote hain. Asli PostgreSQL database, secure auth, Razorpay live
payment aur cloud image storage baad ke modules mein connect honge
(schema aur `.env.example` taiyaar hain). UI aur poora flow wahi rahega.

## Setup (laptop par)

```bash
npm install
cp .env.example .env   # DATABASE_URL, secrets, Razorpay test keys bharo
npm run db:generate
npm run db:push        # PostgreSQL chahiye
npm run db:seed
npm run dev            # http://localhost:3000
npm run build          # production build check
```

## Deployment

Vercel project `shopkart-ecommerce` — live:
https://shopkart-ecommerce-red.vercel.app

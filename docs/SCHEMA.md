# ShopKart — Database Schema (PostgreSQL + Prisma)

Poora schema `prisma/schema.prisma` mein hai. Prices INR mein
(`Decimal(10,2)`), order total hamesha server par calculate hoga.

## Models
| Model | Kaam |
|---|---|
| **User** | Customer/Admin/Staff, email+phone unique, password hash, role, reset token |
| **Address** | User ke saved address, ek default |
| **Category** | Parent-child tree: Fashion/Electronics/Grocery + sub-categories |
| **Product** | Naam, slug, brand, category, base price/MRP, featured/best-seller flags, rating |
| **ProductVariant** | SKU, size/colour/pack (attributes JSON), apni price + stock — price ka asli source |
| **ProductImage** | Cloudinary image URLs, sort order |
| **CartItem** | User + variant unique, quantity |
| **WishlistItem** | User + product unique |
| **Coupon** | PERCENT / FLAT / FREE_SHIPPING, min order, max discount, usage limit, expiry |
| **Order** | Order number, status, payment method/status, subtotal/discount/shipping/total, address snapshot (JSON), tracking, invoice |
| **OrderItem** | Product/variant naam + price snapshot (baad mein price badle to purana order na badle) |
| **Payment** | Razorpay order/payment ID + signature (server verify), refund ID, COD bhi yahin |
| **Review** | 1-5 rating, ek user ek product par ek review, admin approval |
| **Banner** | Home hero/offer banners, schedule + sort order |
| **ReturnRequest** | Return reason, status, refund amount |

## Enums
- `Role`: CUSTOMER, ADMIN, STAFF
- `OrderStatus`: PENDING → CONFIRMED → PACKED → SHIPPED → OUT_FOR_DELIVERY → DELIVERED (+ CANCELLED/RETURNED/REFUNDED)
- `PaymentMethod`: RAZORPAY, COD · `PaymentStatus`: PENDING, PAID, FAILED, REFUNDED
- `CouponType`: PERCENT, FLAT, FREE_SHIPPING
- `ReturnStatus`: REQUESTED, APPROVED, REJECTED, PICKED_UP, REFUNDED

## Zaroori rules (code mein lagu honge)
- Price hamesha **server par variant price se** calculate hogi, client se
  aaya total kabhi trust nahi hoga.
- Razorpay signature **server par verify** hogi tabhi order PAID hoga.
- Stock order par ghatega, cancel/return par wapas badhega.
- Order mein naam/price/address ka **snapshot** rahega.
- Admin routes role check ke bina nahi khulenge.

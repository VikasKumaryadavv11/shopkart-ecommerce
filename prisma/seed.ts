import { PrismaClient } from "@prisma/client";
import { categories, products, banners } from "../src/data/catalog";

const prisma = new PrismaClient();

async function main() {
  // Demo admin + customer (passwords are hashed in Module 2 auth; placeholders here)
  await prisma.user.upsert({
    where: { email: "admin@shopkart.demo" },
    update: {},
    create: { name: "ShopKart Admin", email: "admin@shopkart.demo", passwordHash: "CHANGE_IN_MODULE_2", role: "ADMIN" },
  });
  await prisma.user.upsert({
    where: { email: "customer@shopkart.demo" },
    update: {},
    create: { name: "Demo Customer", email: "customer@shopkart.demo", phone: "9876543210", passwordHash: "CHANGE_IN_MODULE_2", role: "CUSTOMER" },
  });

  const parentIds: Record<string, string> = {};
  for (const c of categories) {
    const parent = await prisma.category.upsert({
      where: { slug: c.slug }, update: {},
      create: { name: c.name, slug: c.slug, description: c.tagline, imageUrl: c.image },
    });
    parentIds[c.name] = parent.id;
    for (const sub of c.subs) {
      const slug = `${c.slug}-${sub.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
      await prisma.category.upsert({
        where: { slug }, update: {},
        create: { name: sub, slug, parentId: parent.id },
      });
    }
  }

  for (const p of products.slice(0, 60)) { // seed subset; full 200+/category catalogue lives in src/data/catalog.ts
    const subSlug = `${p.category.toLowerCase()}-${p.sub.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    const category = await prisma.category.findUnique({ where: { slug: subSlug } });
    const product = await prisma.product.upsert({
      where: { slug: p.slug }, update: {},
      create: {
        name: p.name, slug: p.slug, brand: p.brand,
        description: `${p.name} by ${p.brand}. Quality checked, easy returns, delivered across India.`,
        categoryId: category?.id ?? parentIds[p.category],
        basePrice: p.price, mrp: p.mrp,
        isFeatured: !!p.featured, isBestSeller: !!p.bestSeller,
        ratingAvg: p.rating, ratingCount: p.ratingCount,
        images: { create: [{ url: p.image, alt: p.name }] },
        variants: { create: [{ sku: `SK-${p.slug.toUpperCase().slice(0, 18)}`, name: p.variants[0], price: p.price, mrp: p.mrp, stock: p.stock, attributes: { label: p.variants[0] } }] },
      },
    });
    console.log("seeded", product.slug);
  }

  for (const [i, b] of banners.entries()) {
    await prisma.banner.create({ data: { title: b.title, subtitle: b.subtitle, imageUrl: b.image, linkUrl: "/products", position: "home-hero", sortOrder: i } });
  }
  await prisma.coupon.upsert({
    where: { code: "WELCOME10" }, update: {},
    create: { code: "WELCOME10", description: "10% off up to ₹200 on first order", type: "PERCENT", value: 10, minOrderValue: 499, maxDiscount: 200 },
  });
  await prisma.coupon.upsert({
    where: { code: "FREESHIP" }, update: {},
    create: { code: "FREESHIP", description: "Free shipping above ₹999", type: "FREE_SHIPPING", value: 0, minOrderValue: 999 },
  });
  console.log("Seed complete: 3 categories, 12 products, banners, coupons.");
}

main().finally(() => prisma.$disconnect());

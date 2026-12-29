// ShopKart demo catalogue — programmatically generated, 200+ items in EVERY category.
// Real database (PostgreSQL + Prisma) connects in a later module; shapes match prisma/schema.prisma.
export type Product = {
  id: string; name: string; slug: string; brand: string;
  category: string; sub: string; price: number; mrp: number;
  rating: number; ratingCount: number; image: string; stock: number;
  variants: string[]; badge?: string; featured?: boolean; bestSeller?: boolean; isNew?: boolean;
  desc: string;
};
export type Category = { name: string; slug: string; tagline: string; icon: string; image: string; subs: string[] };

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

// Deterministic pseudo-random so server and client render the same catalogue.
function rng(seed: number) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

type CatCfg = {
  name: string; slug: string; tagline: string; icon: string; images: string[];
  brands: string[]; variants: string[]; price: [number, number];
  subs: { name: string; items: string[] }[];
};

const C: CatCfg[] = [
  { name: "Fashion", slug: "fashion", tagline: "Clothing, footwear & watches", icon: "F",
    images: ["photo-1441986300917-64674bd600d8","photo-1445205170230-053b83016050","photo-1542291026-7eec264c27ff","photo-1523275335684-37898b6baf30","photo-1595777457583-95e059d581b8","photo-1551028719-00167b16eac5","photo-1521572163474-6864f9cf17ab","photo-1542272604-787c3835535d"],
    brands: ["StrideX","UrbanThread","Aura","TimeCraft","DenimCo","Velvetine","MetroWear","Klassik"],
    variants: ["Size S","Size M","Size L","Size XL","UK 7","UK 8","UK 9","Black","Blue","Maroon"], price: [299, 4999],
    subs: [
      { name: "Men", items: ["Cotton Casual Shirt","Slim Fit T-Shirt","Checked Formal Shirt","Denim Jacket","Cotton Kurta","Hooded Sweatshirt","Cargo Trousers","Polo T-Shirt","Winter Jacket","Linen Shirt","Track Pants","Ethnic Nehru Jacket"] },
      { name: "Women", items: ["Festive Anarkali Dress","Cotton Saree","Floral Maxi Dress","Embroidered Kurti","Palazzo Set","Denim Jeans","Party Gown","Winter Cardigan","Printed Top","Lehenga Choli","Straight Kurta Set","Shimmer Blouse"] },
      { name: "Footwear", items: ["Running Sports Shoes","Casual Sneakers","Leather Formal Shoes","Walking Shoes","Sandals","Loafers","High-Top Sneakers","Slip-On Shoes","Trekking Boots","Canvas Shoes","Ballet Flats","Heeled Sandals"] },
      { name: "Watches & Accessories", items: ["Classic Analog Watch","Chronograph Watch","Leather Belt","Sunglasses","Canvas Backpack","Leather Wallet","Baseball Cap","Handbag","Travel Duffel Bag","Steel Bracelet Watch","Sling Bag","Woolen Scarf"] },
    ] },
  { name: "Mobiles", slug: "mobiles", tagline: "Smartphones, tablets & accessories", icon: "M",
    images: ["photo-1511707171634-5f897ff02aa9","photo-1592750475338-74cb14b21085","photo-1580910051074-3eb694886505","photo-1601784551446-20c9e07cdbdb","photo-1574944985070-8f3ebc6b79d2","photo-1605236453806-6ff36851218e"],
    brands: ["NovaPhone","PixelPro","GalaxyEdge","TurboMobile","Astra","ZenFoneX","Orbit","VibeMobile"],
    variants: ["64 GB / Black","128 GB / Blue","256 GB / Silver","8 GB RAM","12 GB RAM","Dual SIM"], price: [6999, 89999],
    subs: [
      { name: "Smartphones", items: ["5G Smartphone","AMOLED Display Phone","108MP Camera Phone","Gaming Smartphone","Budget 4G Phone","Foldable Smartphone","Selfie Expert Phone","Long Battery Phone","Curved Display Phone","Flagship Camera Phone","Compact Smartphone","Rugged Outdoor Phone"] },
      { name: "Tablets", items: ["Wi-Fi Tablet 10 inch","Study Tablet","Drawing Tablet with Pen","Kids Learning Tablet","4G Calling Tablet","Pro Tablet 12 inch","Reading Tablet","Gaming Tablet","Business Tablet","Mini Tablet 8 inch"] },
      { name: "Mobile Accessories", items: ["Fast Charger 65W","Braided USB Cable","Wireless Power Bank 20000mAh","Shockproof Back Cover","Tempered Glass Guard","Car Phone Holder","Bluetooth Neckband","OTG Adapter","Ring Light Stand","Phone Cooling Fan","Magnetic Wallet Cover","3-in-1 Charging Cable"] },
      { name: "Refurbished Phones", items: ["Certified Refurbished Phone","Open-Box Smartphone","Pre-Owned Flagship","Refurbished Budget Phone","Like-New 5G Phone","Renewed Camera Phone","Refurbished Tablet","Open-Box Gaming Phone"] },
    ] },
  { name: "Electronics", slug: "electronics", tagline: "Audio, laptops, TV & gadgets", icon: "E",
    images: ["photo-1498049794561-7780e7231661","photo-1505740420928-5e560c06d30e","photo-1496181133206-80ce9b88a853","photo-1579586337278-3befd40fd17a","photo-1593642632823-8f785ba67e45","photo-1583394838336-acd977736f90","photo-1546868871-7041f2a55e12","photo-1526738549149-8e07eca6c147"],
    brands: ["SoundWave","ProBook","FitTrack","VoltEdge","NexTech","ClearView","AudioMax","SmartHome"],
    variants: ["Black","White","512 GB SSD","16 GB RAM","55 inch","Bluetooth 5.3","Wi-Fi + Bluetooth"], price: [499, 129999],
    subs: [
      { name: "Audio", items: ["Wireless Headphones","True Wireless Earbuds","Bluetooth Speaker","Soundbar with Subwoofer","Wired Earphones","Party Speaker","Noise Cancelling Headphones","Home Theatre System","Studio Headphones","Portable Mini Speaker","Gaming Headset","Karaoke Speaker"] },
      { name: "Laptops & Computers", items: ["Slim Laptop","Gaming Laptop","2-in-1 Touch Laptop","Student Laptop","Creator Laptop","Mini PC","All-in-One Desktop","Mechanical Keyboard","Wireless Mouse","27 inch Monitor","Webcam Full HD","External SSD 1TB"] },
      { name: "TV & Entertainment", items: ["4K Smart TV","QLED TV","Full HD LED TV","Android TV Box","Projector HD","Streaming Stick","OLED TV","Curved Gaming Monitor","Digital Photo Frame","Satellite Receiver"] },
      { name: "Smart Gadgets", items: ["Smart Watch with Calling","Fitness Band","Smart Bulb Pack","Video Doorbell","Smart Plug","Drone Camera","Action Camera","VR Headset","Smart Speaker","Robot Vacuum","Air Purifier","Dash Camera"] },
    ] },
  { name: "Beauty", slug: "beauty", tagline: "Makeup, skincare, haircare & perfume", icon: "B",
    images: ["photo-1596462502278-27bfdc403348","photo-1620916566398-39f1143ab7be","photo-1541643600914-78b084683601","photo-1522335789203-aabd1fc54bc9","photo-1571781926291-c477ebfd024b","photo-1512496015851-a90fb38ba796","photo-1608248543803-ba4f8c70ae0b","photo-1556228720-195a672e8a03"],
    brands: ["GlowUp","AuraSkin","Velvetine","PureHerb","LuxeMist","SilkTouch","Radiance","Botanic"],
    variants: ["50 ml","100 ml","200 ml","Shade 01","Shade 02","Pack of 2","Combo Pack"], price: [149, 2999],
    subs: [
      { name: "Makeup", items: ["Matte Lipstick","Liquid Foundation","Compact Powder","Waterproof Mascara","Eyeliner Pen","Blush Palette","Makeup Brush Set","BB Cream","Nail Polish Set","Highlighter Stick","Concealer","Eyeshadow Palette"] },
      { name: "Skincare", items: ["Vitamin C Face Serum","Moisturising Cream","Sunscreen SPF 50","Face Wash Gel","Aloe Vera Gel","Night Repair Cream","Face Scrub","Sheet Mask Pack","Under Eye Cream","Toner Mist","Charcoal Face Mask","Body Lotion"] },
      { name: "Haircare", items: ["Argan Hair Oil","Keratin Shampoo","Hair Conditioner","Hair Serum","Anti-Dandruff Shampoo","Hair Mask Spa","Heat Protect Spray","Hair Colour Kit","Onion Hair Oil","Curl Defining Cream","Dry Shampoo","Hair Growth Tonic"] },
      { name: "Perfume & Grooming", items: ["Long Lasting Perfume","Attar Roll-On","Body Mist Spray","Electric Trimmer","Beard Oil","Shaving Kit","Deodorant Spray","Hair Dryer","Straightener Brush","Manicure Set","Bath Salt Soak","Luxury Gift Set"] },
    ] },
  { name: "Home", slug: "home", tagline: "Kitchen, decor, bedding & cleaning", icon: "H",
    images: ["photo-1556228453-efd6c1ff04f6","photo-1586023492125-27b2c045efd7","photo-1522708323590-d24dbb6b0267","photo-1556911220-bff31c812dba","photo-1584100936595-c0654b55a2e2","photo-1567016432779-094069958ea5"],
    brands: ["HomeNest","CasaLiving","KitchenPro","DreamRest","UrbanHome","CleanMate"],
    variants: ["Pack of 1","Pack of 2","Pack of 4","King Size","Queen Size","Steel","Wooden Finish"], price: [199, 14999],
    subs: [
      { name: "Kitchen", items: ["Non-Stick Cookware Set","Pressure Cooker 5L","Mixer Grinder","Dinner Set 24 Pieces","Steel Water Bottle","Electric Kettle","Air Fryer","Storage Container Set","Knife Set","Induction Cooktop","Lunch Box Steel","Coffee Mug Set"] },
      { name: "Bedding", items: ["Cotton Bedsheet King","Memory Foam Pillow","Winter Blanket","Comforter Set","Mattress Protector","Cushion Covers Set","Quilt Double Bed","Pillow Covers Pair","Bed Runner","Mosquito Net"] },
      { name: "Decor & Lighting", items: ["Wall Clock","Table Lamp","LED Strip Lights","Photo Frame Set","Artificial Plant","Wall Painting","Scented Candle Set","Floor Lamp","Curtains Pair","Door Mat","Vase Set","String Fairy Lights"] },
      { name: "Cleaning & Storage", items: ["Spin Mop Set","Vacuum Storage Bags","Laundry Basket","Shoe Rack 4 Tier","Wardrobe Organizer","Cleaning Brush Set","Dustbin Pedal","Ironing Board","Clothes Drying Stand","Tool Kit Box"] },
    ] },
  { name: "Appliances", slug: "appliances", tagline: "Fridge, washing machine, AC & more", icon: "A",
    images: ["photo-1571175443880-49e1d25b2bc5","photo-1626806787461-102c1bfaaea1","photo-1584568694244-14fbdf83bd30","photo-1556911220-e15b29be8c8f","photo-1584267385494-9fdd9a71ad75"],
    brands: ["CoolTech","WashPro","VoltEdge","HomeChef","AirBreeze","PowerMax"],
    variants: ["5 Star","3 Star","Inverter","1.5 Ton","7 kg","Double Door","Wi-Fi Enabled"], price: [999, 89999],
    subs: [
      { name: "Refrigerators", items: ["Double Door Refrigerator","Single Door Fridge","Side by Side Refrigerator","Mini Fridge","French Door Refrigerator","Convertible Fridge","Frost Free Refrigerator","Deep Freezer"] },
      { name: "Washing Machines", items: ["Front Load Washing Machine","Top Load Washing Machine","Semi Automatic Washer","Washer Dryer Combo","Smart Wi-Fi Washer","Inverter Washing Machine","Twin Tub Washer"] },
      { name: "AC & Cooling", items: ["Split AC Inverter","Window AC","Portable AC","Tower Fan","Ceiling Fan BLDC","Air Cooler Desert","Pedestal Fan","Exhaust Fan"] },
      { name: "Kitchen Appliances", items: ["Microwave Oven","OTG Oven 28L","Dishwasher","Water Purifier RO","Chimney Auto Clean","Food Processor","Sandwich Maker","Juicer Mixer","Rice Cooker","Induction Hob"] },
    ] },
  { name: "Grocery", slug: "grocery", tagline: "Daily essentials, fresh & fast", icon: "G",
    images: ["photo-1542838132-92c53300491e","photo-1586201375761-83865001e31c","photo-1610832958506-aa56368176cf","photo-1540420773420-3366772f4999","photo-1509440159596-0249088772ff","photo-1550583724-b2692b85b150","photo-1518977676601-b53f82aba655","photo-1587049352846-4a222e784d38"],
    brands: ["FreshKart","FarmFresh","DailyNeeds","PureGrain","NatureBox","SpiceRoute"],
    variants: ["500 g","1 kg","2 kg","5 kg","10 kg","500 ml","1 L","Pack of 4"], price: [25, 1499],
    subs: [
      { name: "Atta, Rice & Dal", items: ["Premium Basmati Rice","Whole Wheat Atta","Toor Dal","Moong Dal","Brown Rice","Multigrain Atta","Chana Dal","Poha","Suji Rava","Maida","Quinoa","Millets Mix"] },
      { name: "Fruits & Vegetables", items: ["Fresh Seasonal Fruits Box","Organic Vegetables Basket","Farm Potatoes","Onions","Tomatoes","Bananas","Apples","Mangoes Alphonso","Tender Coconut","Leafy Greens Bunch","Carrots","Lemons"] },
      { name: "Dairy & Bakery", items: ["Fresh Toned Milk","Greek Yogurt","Paneer Fresh","Butter Salted","Cheese Slices","Brown Bread","Farm Eggs 12","Curd Cup","Ghee Pure","Ice Cream Tub","Croissant Pack","Cake Rusk"] },
      { name: "Snacks & Beverages", items: ["Roasted Makhana","Masala Chips","Cold Coffee","Green Tea","Assam Tea Leaves","Instant Coffee","Mixed Dry Fruits","Almonds Premium","Honey Raw","Peanut Butter","Biscuits Family Pack","Energy Drink"] },
    ] },
  { name: "Toys", slug: "toys", tagline: "Toys, games & baby care", icon: "T",
    images: ["photo-1558060370-d644479cb6f7","photo-1566576912321-d58ddd7a6088","photo-1515488042361-ee00e0ddd4e4","photo-1596461404969-9ae70f2830c1","photo-1587654780291-39c9404d746b"],
    brands: ["PlayZone","KidJoy","FunFactory","LittleStar","GameHub"],
    variants: ["Age 3+","Age 5+","Age 8+","Pack of 1","With Batteries","Rechargeable"], price: [149, 4999],
    subs: [
      { name: "Toys & Games", items: ["Remote Control Car","Building Blocks Set","Soft Teddy Bear","Puzzle 500 Pieces","Board Game Family","Toy Train Set","Water Gun","Doll House","Action Figure","Chess Set Wooden","Rubik Cube","Toy Kitchen Set"] },
      { name: "Baby Care", items: ["Baby Diapers Pack","Baby Wipes","Feeding Bottle Set","Baby Blanket Soft","Baby Shampoo Gentle","Stroller Lightweight","Baby Carrier","Teether Toy","Baby Lotion","High Chair"] },
      { name: "School & Learning", items: ["School Bag Cartoon","Geometry Box","Colour Pencil Set","Drawing Book","Water Bottle Kids","Lunch Box Kids","Abacus Learning Toy","Flash Cards ABC","Globe World Map","Science Kit"] },
      { name: "Outdoor Play", items: ["Cricket Bat Kids","Football Size 5","Badminton Set","Skipping Rope","Bicycle 20 inch","Skateboard","Inflatable Pool","Kite Pack","Hula Hoop","Basketball"] },
    ] },
  { name: "Sports", slug: "sports", tagline: "Fitness, cricket & outdoor gear", icon: "S",
    images: ["photo-1461896836934-ffe607ba8211","photo-1517836357463-d25dfeac3438","photo-1571019613454-1cb2f99b2d8b","photo-1535131749006-b7f58c99034b","photo-1526506118085-60ce8714f8c5"],
    brands: ["FitPro","SportX","PowerFit","TrailBlazer","Champion"],
    variants: ["Standard","Pro","Size M","Size L","Pack of 2","Adjustable"], price: [199, 24999],
    subs: [
      { name: "Fitness", items: ["Adjustable Dumbbell Set","Yoga Mat Anti-Skid","Resistance Bands Set","Home Gym Bench","Kettlebell","Push-Up Board","Skipping Rope Pro","Foam Roller","Pull-Up Bar","Treadmill Foldable","Exercise Cycle","Weight Plates Set"] },
      { name: "Cricket & Outdoor", items: ["English Willow Cricket Bat","Cricket Ball Leather","Batting Gloves","Cricket Kit Bag","Football Boots","Badminton Racket","Tennis Racket","Camping Tent 4 Person","Trekking Backpack","Fishing Rod Set","Binoculars","Cycling Helmet"] },
      { name: "Sports Wear", items: ["Dry-Fit T-Shirt","Track Jacket","Gym Gloves","Compression Leggings","Sports Cap","Running Shorts","Yoga Pants","Wrist Support","Knee Support","Sports Socks Pack"] },
      { name: "Cycles & More", items: ["Mountain Bike 27.5 inch","Road Cycle","Kids Bicycle","Electric Cycle","Skateboard Pro","Roller Skates","Table Tennis Set","Carrom Board","Dart Board","Swimming Goggles"] },
    ] },
  { name: "Furniture", slug: "furniture", tagline: "Sofa, bed, table & storage", icon: "Fu",
    images: ["photo-1555041469-a586c61ea9bc","photo-1524758631624-e2822e304c36","photo-1506439773649-6e0eb8cfb237","photo-1592078615290-033ee584e267","photo-1538688525198-9b88f6f53126"],
    brands: ["CasaLiving","WoodCraft","UrbanNest","ComfortZone","OakLine"],
    variants: ["Teak Finish","Walnut Finish","Grey Fabric","King Size","Queen Size","3 Seater"], price: [999, 79999],
    subs: [
      { name: "Sofas & Chairs", items: ["3 Seater Fabric Sofa","L-Shape Sofa","Recliner Chair","Dining Chair Set","Office Chair Ergonomic","Accent Armchair","Sofa Cum Bed","Bean Bag XL","Rocking Chair","Bar Stools Pair"] },
      { name: "Beds & Mattresses", items: ["King Size Bed Wooden","Queen Bed with Storage","Single Bed","Memory Foam Mattress","Spring Mattress","Bunk Bed Kids","Headboard Cushioned","Mattress Topper"] },
      { name: "Tables & Desks", items: ["Dining Table 6 Seater","Study Desk","Coffee Table","Computer Table","Side Table Pair","Console Table","Folding Table","TV Unit"] },
      { name: "Storage", items: ["Wardrobe 3 Door","Bookshelf 5 Tier","Shoe Cabinet","Chest of Drawers","Kitchen Cabinet","Dressing Table","Storage Ottoman","Wall Shelf Set"] },
    ] },
  { name: "Travel", slug: "travel", tagline: "Flights, hotels, buses & packages", icon: "Tr",
    images: ["photo-1436491865332-7a61a109cc05","photo-1566073771259-6a8506099945","photo-1544620347-c4fd4a3d5957","photo-1503220317375-aaad61436b1b","photo-1488646953014-85cb44e25828","photo-1530521954074-e64f6810b32d"],
    brands: ["SkyWay Air","HotelGrand","RoadKing Travels","TripNest","StayComfort","YatraKart"],
    variants: ["Economy","Premium Economy","Business","Deluxe Room","AC Sleeper","2 Nights / 3 Days","4 Nights / 5 Days"], price: [499, 99999],
    subs: [
      { name: "Flights", items: ["Gorakhpur to Delhi Flight","Lucknow to Mumbai Flight","Delhi to Goa Flight","Delhi to Bengaluru Flight","Varanasi to Delhi Flight","Delhi to Jaipur Flight","Lucknow to Hyderabad Flight","Delhi to Chennai Flight","Patna to Delhi Flight","Delhi to Kolkata Flight","Mumbai to Goa Flight","Delhi to Pune Flight"] },
      { name: "Hotels", items: ["Deluxe Hotel Stay Goa","Family Hotel Jaipur","Business Hotel Delhi","Beach Resort Stay","Hill View Hotel Manali","Budget Hotel Lucknow","Luxury Stay Udaipur","Lake View Hotel Nainital","City Hotel Mumbai","Heritage Haveli Stay","Resort Stay Kerala","Mountain Cottage Stay"] },
      { name: "Buses", items: ["Gorakhpur to Lucknow Bus","Delhi to Jaipur Volvo","Lucknow to Varanasi Bus","Delhi to Manali Volvo","Mumbai to Pune Bus","Bengaluru to Chennai Bus","Delhi to Agra Bus","Patna to Ranchi Bus","Hyderabad to Bengaluru Bus","Jaipur to Udaipur Bus"] },
      { name: "Holiday Packages", items: ["Goa Holiday Package","Kashmir Tour Package","Kerala Backwater Package","Rajasthan Royal Tour","Manali Honeymoon Package","Andaman Island Package","Golden Triangle Tour","Char Dham Yatra Package","Coorg Coffee Trail","Darjeeling Hill Package","Rishikesh Adventure Trip","Dubai City Package"] },
    ] },
];

const ADJ = ["Premium","Classic","Pro","Ultra","Essential","Deluxe","Signature","Everyday","Elite","Comfort","Smart","Heritage"];
const PER_CAT = 216; // 200+ in every list

function build(): Product[] {
  const out: Product[] = [];
  C.forEach((cat, ci) => {
    const rand = rng(12345 + ci * 999);
    const perSub = Math.ceil(PER_CAT / cat.subs.length);
    cat.subs.forEach((sub, si) => {
      for (let i = 0; i < perSub; i++) {
        const base = sub.items[i % sub.items.length];
        const adj = ADJ[Math.floor(i / sub.items.length) % ADJ.length];
        const model = `${cat.slug.slice(0, 2).toUpperCase()}${100 + i}`;
        const name = i < sub.items.length ? base : `${adj} ${base} ${model}`;
        let [lo, hi] = cat.price;
        if (cat.slug === "travel") {
          if (sub.name === "Flights") [lo, hi] = [2499, 14999];
          else if (sub.name === "Hotels") [lo, hi] = [999, 12999];
          else if (sub.name === "Buses") [lo, hi] = [299, 2499];
          else [lo, hi] = [7999, 79999];
        }
        const price = Math.max(19, Math.round((lo + rand() * (hi - lo)) / 10) * 10 - 1);
        const mrp = Math.round(price * (1.25 + rand() * 0.9));
        const slug = `${cat.slug}-${sub.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${i + 1}`;
        out.push({
          id: slug, slug, name, brand: cat.brands[Math.floor(rand() * cat.brands.length)],
          category: cat.name, sub: sub.name, price, mrp,
          rating: Math.round((3.8 + rand() * 1.2) * 10) / 10,
          ratingCount: 120 + Math.floor(rand() * 9000),
          image: img(cat.images[Math.floor(rand() * cat.images.length)]),
          stock: Math.floor(rand() * 120),
          variants: cat.variants.slice(0, 3 + Math.floor(rand() * 3)),
          badge: i % 7 === 0 ? "Bestseller" : i % 11 === 0 ? "New Launch" : undefined,
          featured: i % 9 === 0, bestSeller: i % 6 === 0, isNew: i % 8 === 0,
          desc: `${name} by ${cat.brands[0]} — quality checked, easy returns and fast delivery across India. ${cat.tagline}.`,
        });
      }
    });
  });
  return out;
}

export const products: Product[] = build();
export const categories: Category[] = C.map((c) => ({
  name: c.name, slug: c.slug, tagline: c.tagline, icon: c.icon,
  image: img(c.images[0]), subs: c.subs.map((s) => s.name),
}));
export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
export const offPct = (p: Product) => Math.max(0, Math.round((1 - p.price / p.mrp) * 100));

export const banners = [
  { title: "New Year Big Sale", subtitle: "Up to 70% off Fashion, Electronics, Beauty & more", cta: "Shop Fashion", href: "/products?cat=fashion", image: img("photo-1441986300917-64674bd600d8") },
  { title: "Electronics Fest", subtitle: "Phones, audio and laptops at festive prices", cta: "Shop Electronics", href: "/products?cat=electronics", image: img("photo-1498049794561-7780e7231661") },
  { title: "Fresh Grocery in Minutes", subtitle: "Daily essentials delivered fast to your door", cta: "Shop Grocery", href: "/products?cat=grocery", image: img("photo-1542838132-92c53300491e") },
  { title: "Beauty Bonanza", subtitle: "Makeup, skincare and perfume from ₹149", cta: "Shop Beauty", href: "/products?cat=beauty", image: img("photo-1596462502278-27bfdc403348") },
  { title: "Travel Deals", subtitle: "Flights, hotels and holiday packages up to 40% off", cta: "Explore Travel", href: "/products?cat=travel", image: img("photo-1436491865332-7a61a109cc05") },
];

export const coupons = [
  { code: "WELCOME10", desc: "10% off up to ₹500 on orders above ₹499", type: "percent" as const, value: 10, cap: 500, min: 499 },
  { code: "FREESHIP", desc: "Free delivery on orders above ₹299", type: "freeship" as const, value: 0, cap: 0, min: 299 },
  { code: "BIGSALE20", desc: "20% off up to ₹1,000 on orders above ₹1,999", type: "percent" as const, value: 20, cap: 1000, min: 1999 },
  { code: "GROCERY5", desc: "5% off up to ₹150, no minimum order", type: "percent" as const, value: 5, cap: 150, min: 0 },
];

export const reviewPool = [
  { name: "Rahul Verma", stars: 5, text: "Quality bahut achhi hai, delivery time par mili. Value for money." },
  { name: "Priya Singh", stars: 4, text: "Product as shown in photo. Packaging neat thi, recommend karungi." },
  { name: "Amit Kumar", stars: 5, text: "Is price mein best option hai. Dusri baar order kiya hai." },
  { name: "Sneha Gupta", stars: 4, text: "Good quality, size bilkul sahi aaya. Delivery 2 din mein ho gayi." },
  { name: "Vivek Yadav", stars: 5, text: "Original product mila, bill ke saath. ShopKart service badhiya hai." },
  { name: "Kajal Mishra", stars: 4, text: "Colour photo jaisa hi hai. Return process bhi easy laga." },
];
export const reviewsFor = (slug: string) => {
  let h = 0; for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) % 997;
  return [0, 1, 2].map((i) => reviewPool[(h + i * 2) % reviewPool.length]);
};

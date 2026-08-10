require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('✅ MongoDB Connected for seeding');
};

// ─── Seed Users ────────────────────────────────────────────────────────────
const users = [
  {
    name: 'Admin User',
    email: 'admin@store.com',
    password: 'Admin@123',
    role: 'admin',
    phone: '+1-555-000-0001',
    isActive: true,
    isEmailVerified: true,
  },
  {
    name: 'John Smith',
    email: 'john@example.com',
    password: 'Customer@123',
    role: 'customer',
    phone: '+1-555-000-0002',
    isActive: true,
    isEmailVerified: true,
    addresses: [
      {
        street: '123 Main Street',
        city: 'New York',
        state: 'NY',
        zip: '10001',
        country: 'US',
        isDefault: true,
      },
    ],
  },
  {
    name: 'Jane Doe',
    email: 'jane@example.com',
    password: 'Customer@123',
    role: 'customer',
    phone: '+1-555-000-0003',
    isActive: true,
    isEmailVerified: true,
    addresses: [
      {
        street: '456 Oak Avenue',
        city: 'Los Angeles',
        state: 'CA',
        zip: '90001',
        country: 'US',
        isDefault: true,
      },
    ],
  },
  {
    name: 'Tech Seller',
    email: 'seller@store.com',
    password: 'Seller@123',
    role: 'seller',
    phone: '+1-555-000-0004',
    isActive: true,
    isEmailVerified: true,
  },
];

// ─── Seed Categories ───────────────────────────────────────────────────────
const categoriesData = [
  {
    name: 'Electronics',
    description: 'Latest gadgets, devices, and electronic accessories',
    isActive: true,
    sortOrder: 1,
  },
  {
    name: 'Clothing',
    description: 'Trendy fashion for men, women, and children',
    isActive: true,
    sortOrder: 2,
  },
  {
    name: 'Books',
    description: 'Best sellers, educational books, and literature',
    isActive: true,
    sortOrder: 3,
  },
  {
    name: 'Home & Kitchen',
    description: 'Everything you need to make your home beautiful and functional',
    isActive: true,
    sortOrder: 4,
  },
  {
    name: 'Sports',
    description: 'Sports equipment, fitness gear, and outdoor supplies',
    isActive: true,
    sortOrder: 5,
  },
  {
    name: 'Beauty',
    description: 'Skincare, makeup, hair care, and personal care products',
    isActive: true,
    sortOrder: 6,
  },
];

// ─── Seed Products ─────────────────────────────────────────────────────────
const createProductsData = (categories, seller) => [
  // ELECTRONICS
  {
    name: 'Apple iPhone 15 Pro Max 256GB',
    description: 'The most advanced iPhone ever. Featuring the A17 Pro chip with 6-core GPU, a new titanium design, Action button, and the most powerful iPhone camera system ever.',
    shortDescription: 'The ultimate iPhone with titanium design and A17 Pro chip.',
    category: categories['Electronics'],
    seller,
    price: 1199.99,
    discountPrice: 1099.99,
    stock: 50,
    images: [
      { url: 'https://images.unsplash.com/photo-1695048132938-2f347a388f13?w=800', publicId: 'iphone15pro_1', alt: 'iPhone 15 Pro Max' },
    ],
    specifications: [
      { key: 'Chip', value: 'A17 Pro' },
      { key: 'Display', value: '6.7-inch Super Retina XDR' },
      { key: 'Storage', value: '256GB' },
      { key: 'RAM', value: '8GB' },
      { key: 'Battery', value: '4422 mAh' },
      { key: 'Camera', value: '48MP + 12MP + 12MP Triple Rear' },
    ],
    tags: ['iphone', 'apple', 'smartphone', '5g', 'ios'],
    isFeatured: true,
    ratings: 4.8,
    numReviews: 324,
    totalSold: 1200,
  },
  {
    name: 'Samsung 65" QLED 4K Smart TV',
    description: 'Experience stunning picture quality with Samsung QLED technology. Quantum Dot display delivers a billion shades of brilliant color, even in bright rooms.',
    shortDescription: '65" QLED 4K TV with Quantum Dot technology.',
    category: categories['Electronics'],
    seller,
    price: 1299.99,
    discountPrice: 999.99,
    stock: 25,
    images: [
      { url: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800', publicId: 'samsung_tv_1', alt: 'Samsung QLED TV' },
    ],
    specifications: [
      { key: 'Screen Size', value: '65 inches' },
      { key: 'Resolution', value: '4K (3840 x 2160)' },
      { key: 'Display Type', value: 'QLED' },
      { key: 'Refresh Rate', value: '120Hz' },
      { key: 'HDR', value: 'HDR10+, HLG' },
      { key: 'Smart TV', value: 'Tizen OS' },
    ],
    tags: ['tv', 'samsung', 'qled', '4k', 'smart-tv'],
    isFeatured: true,
    ratings: 4.6,
    numReviews: 189,
    totalSold: 456,
  },
  {
    name: 'Sony WH-1000XM5 Wireless Headphones',
    description: 'Industry-leading noise canceling headphones with 30-hour battery life, quick charging, exceptional call quality, and comfortable fit for all-day wear.',
    shortDescription: 'Premium ANC headphones with 30h battery life.',
    category: categories['Electronics'],
    seller,
    price: 399.99,
    discountPrice: 299.99,
    stock: 100,
    images: [
      { url: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800', publicId: 'sony_xm5_1', alt: 'Sony WH-1000XM5' },
    ],
    specifications: [
      { key: 'Driver', value: '30mm' },
      { key: 'Frequency Response', value: '4Hz - 40,000Hz' },
      { key: 'Battery Life', value: '30 hours' },
      { key: 'Charging', value: 'USB-C, 3min = 3hrs' },
      { key: 'Noise Canceling', value: 'Industry-leading ANC' },
      { key: 'Connectivity', value: 'Bluetooth 5.2, NFC' },
    ],
    tags: ['headphones', 'sony', 'noise-canceling', 'wireless', 'bluetooth'],
    isFeatured: true,
    ratings: 4.9,
    numReviews: 567,
    totalSold: 2340,
  },
  {
    name: 'Apple MacBook Pro 14" M3 Pro',
    description: 'MacBook Pro with M3 Pro chip delivers exceptional performance for demanding pro workflows. Features Liquid Retina XDR display, up to 22 hours of battery life.',
    shortDescription: 'MacBook Pro with M3 Pro chip and Liquid Retina XDR display.',
    category: categories['Electronics'],
    seller,
    price: 1999.99,
    discountPrice: 0,
    stock: 35,
    images: [
      { url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800', publicId: 'macbook_m3_1', alt: 'MacBook Pro M3' },
    ],
    specifications: [
      { key: 'Chip', value: 'Apple M3 Pro' },
      { key: 'RAM', value: '18GB Unified Memory' },
      { key: 'Storage', value: '512GB SSD' },
      { key: 'Display', value: '14.2" Liquid Retina XDR' },
      { key: 'Battery', value: 'Up to 22 hours' },
      { key: 'Ports', value: 'Thunderbolt 4, HDMI, SD Card, MagSafe' },
    ],
    tags: ['macbook', 'apple', 'laptop', 'm3', 'macos'],
    isFeatured: false,
    ratings: 4.7,
    numReviews: 231,
    totalSold: 890,
  },
  // CLOTHING
  {
    name: "Men's Premium Slim-Fit Suit",
    description: "Elevate your wardrobe with this premium slim-fit suit crafted from 100% Italian wool. Perfect for business meetings, formal events, or any occasion where you want to look your absolute best.",
    shortDescription: 'Premium Italian wool slim-fit suit for men.',
    category: categories['Clothing'],
    seller,
    price: 449.99,
    discountPrice: 349.99,
    stock: 80,
    images: [
      { url: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800', publicId: 'mens_suit_1', alt: "Men's Slim-Fit Suit" },
    ],
    specifications: [
      { key: 'Material', value: '100% Italian Wool' },
      { key: 'Fit', value: 'Slim Fit' },
      { key: 'Available Sizes', value: 'XS, S, M, L, XL, XXL' },
      { key: 'Colors', value: 'Navy, Charcoal, Black' },
      { key: 'Care', value: 'Dry Clean Only' },
    ],
    tags: ['suit', 'men', 'formal', 'wool', 'slim-fit'],
    isFeatured: true,
    ratings: 4.5,
    numReviews: 145,
    totalSold: 567,
  },
  {
    name: "Women's Cashmere Sweater",
    description: "Indulge in the luxurious softness of 100% pure cashmere. This classic crew-neck sweater is incredibly soft, warm, and lightweight — perfect for any season.",
    shortDescription: '100% pure cashmere crew-neck sweater for women.',
    category: categories['Clothing'],
    seller,
    price: 199.99,
    discountPrice: 149.99,
    stock: 120,
    images: [
      { url: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800', publicId: 'cashmere_sweater_1', alt: "Women's Cashmere Sweater" },
    ],
    specifications: [
      { key: 'Material', value: '100% Pure Cashmere' },
      { key: 'Fit', value: 'Regular Fit' },
      { key: 'Sizes', value: 'XS, S, M, L, XL' },
      { key: 'Colors', value: 'Ivory, Camel, Grey, Navy, Black' },
      { key: 'Care', value: 'Hand Wash Cold or Dry Clean' },
    ],
    tags: ['sweater', 'women', 'cashmere', 'luxury', 'knitwear'],
    isFeatured: false,
    ratings: 4.7,
    numReviews: 213,
    totalSold: 890,
  },
  {
    name: 'Unisex Classic Fit Denim Jeans',
    description: "Timeless classic denim jeans made from premium Japanese selvedge denim. These jeans get better with age, developing a unique patina that's uniquely yours.",
    shortDescription: 'Premium Japanese selvedge denim jeans.',
    category: categories['Clothing'],
    seller,
    price: 129.99,
    discountPrice: 99.99,
    stock: 200,
    images: [
      { url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800', publicId: 'denim_jeans_1', alt: 'Denim Jeans' },
    ],
    specifications: [
      { key: 'Material', value: '100% Japanese Selvedge Denim' },
      { key: 'Fit', value: 'Classic / Regular Fit' },
      { key: 'Waist Sizes', value: '28" - 40"' },
      { key: 'Inseam', value: '30" or 32"' },
      { key: 'Colors', value: 'Indigo, Black, Light Wash' },
    ],
    tags: ['jeans', 'denim', 'unisex', 'selvedge', 'casual'],
    isFeatured: false,
    ratings: 4.4,
    numReviews: 98,
    totalSold: 450,
  },
  // BOOKS
  {
    name: 'The Psychology of Money - Hardcover',
    description: "Timeless lessons on wealth, greed, and happiness. Doing well with money isn't necessarily about what you know. It's about how you behave. A must-read for everyone.",
    shortDescription: 'Timeless lessons on wealth, greed, and happiness.',
    category: categories['Books'],
    seller,
    price: 24.99,
    discountPrice: 18.99,
    stock: 500,
    images: [
      { url: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800', publicId: 'psychology_money_1', alt: 'The Psychology of Money' },
    ],
    specifications: [
      { key: 'Author', value: 'Morgan Housel' },
      { key: 'Format', value: 'Hardcover' },
      { key: 'Pages', value: '256' },
      { key: 'Publisher', value: 'Harriman House' },
      { key: 'Language', value: 'English' },
      { key: 'ISBN', value: '978-0857197689' },
    ],
    tags: ['finance', 'psychology', 'money', 'investing', 'self-help'],
    isFeatured: false,
    ratings: 4.8,
    numReviews: 1240,
    totalSold: 5600,
  },
  {
    name: 'Atomic Habits - Paperback',
    description: "An Easy & Proven Way to Build Good Habits & Break Bad Ones. The #1 New York Times bestseller. Over 10 million copies sold. Transform your life with tiny changes in behavior.",
    shortDescription: 'The #1 NYT bestseller on building good habits.',
    category: categories['Books'],
    seller,
    price: 16.99,
    discountPrice: 12.99,
    stock: 800,
    images: [
      { url: 'https://images.unsplash.com/photo-1535398089889-dd807df1dfaa?w=800', publicId: 'atomic_habits_1', alt: 'Atomic Habits' },
    ],
    specifications: [
      { key: 'Author', value: 'James Clear' },
      { key: 'Format', value: 'Paperback' },
      { key: 'Pages', value: '320' },
      { key: 'Publisher', value: 'Avery' },
      { key: 'Language', value: 'English' },
      { key: 'ISBN', value: '978-0735211292' },
    ],
    tags: ['habits', 'self-improvement', 'productivity', 'psychology', 'self-help'],
    isFeatured: true,
    ratings: 4.9,
    numReviews: 2890,
    totalSold: 12000,
  },
  // HOME & KITCHEN
  {
    name: 'KitchenAid Artisan Stand Mixer 5Qt',
    description: "The iconic KitchenAid Artisan Stand Mixer with 10 speeds and multiple attachments. Perfect for everything from mixing cookie dough to whipping cream. Tilt-head design for easy access.",
    shortDescription: 'Iconic 5-quart stand mixer with 10 speeds.',
    category: categories['Home & Kitchen'],
    seller,
    price: 449.99,
    discountPrice: 379.99,
    stock: 60,
    images: [
      { url: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=800', publicId: 'kitchenaid_mixer_1', alt: 'KitchenAid Mixer' },
    ],
    specifications: [
      { key: 'Capacity', value: '5 Quart' },
      { key: 'Power', value: '325 Watts' },
      { key: 'Speeds', value: '10 Speeds' },
      { key: 'Attachments', value: 'Flat Beater, Dough Hook, Wire Whip' },
      { key: 'Colors', value: '30+ Colors Available' },
      { key: 'Warranty', value: '1 Year' },
    ],
    tags: ['kitchen', 'mixer', 'baking', 'kitchenaid', 'appliance'],
    isFeatured: true,
    ratings: 4.8,
    numReviews: 3450,
    totalSold: 8900,
  },
  {
    name: 'Nespresso Vertuo Next Coffee Maker',
    description: "Brew authentic espresso and large cups of coffee at the touch of a button. Centrifusion technology extracts the perfect flavor and crema automatically from every capsule.",
    shortDescription: 'One-touch espresso and coffee machine with Centrifusion tech.',
    category: categories['Home & Kitchen'],
    seller,
    price: 199.99,
    discountPrice: 149.99,
    stock: 85,
    images: [
      { url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800', publicId: 'nespresso_1', alt: 'Nespresso Vertuo Next' },
    ],
    specifications: [
      { key: 'Capsule System', value: 'Vertuo Capsules' },
      { key: 'Cup Sizes', value: '5 sizes from Espresso to Alto' },
      { key: 'Water Tank', value: '37 fl. oz.' },
      { key: 'Heating Time', value: '30 seconds' },
      { key: 'Colors', value: 'Black, Grey, White, Red' },
      { key: 'Warranty', value: '1 Year' },
    ],
    tags: ['coffee', 'espresso', 'nespresso', 'kitchen', 'appliance'],
    isFeatured: false,
    ratings: 4.6,
    numReviews: 1230,
    totalSold: 3450,
  },
  {
    name: 'Le Creuset Signature Cast Iron Dutch Oven 5.5Qt',
    description: "The Le Creuset Dutch Oven is the most versatile piece of cookware you'll ever own. From stovetop to oven, this French classic distributes heat evenly for perfect cooking results.",
    shortDescription: 'Legendary French cast iron Dutch oven for perfect cooking.',
    category: categories['Home & Kitchen'],
    seller,
    price: 369.95,
    discountPrice: 299.95,
    stock: 40,
    images: [
      { url: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=800', publicId: 'lecreuset_1', alt: 'Le Creuset Dutch Oven' },
    ],
    specifications: [
      { key: 'Capacity', value: '5.5 Quart' },
      { key: 'Material', value: 'Enameled Cast Iron' },
      { key: 'Compatible Stoves', value: 'All Stovetops including Induction' },
      { key: 'Oven Safe', value: 'Up to 500°F' },
      { key: 'Colors', value: 'Flame, Marseille, Cherry, Artichaut, and more' },
      { key: 'Warranty', value: 'Lifetime' },
    ],
    tags: ['cookware', 'cast-iron', 'le-creuset', 'dutch-oven', 'kitchen'],
    isFeatured: false,
    ratings: 4.9,
    numReviews: 789,
    totalSold: 2300,
  },
  // SPORTS
  {
    name: 'Peloton Bike+ Stationary Exercise Bike',
    description: "The ultimate home exercise bike with a 23.8\" HD touchscreen, auto-resistance for instructors to control your workout, carbon steel frame, and access to thousands of live and on-demand classes.",
    shortDescription: 'Premium exercise bike with 23.8" HD touchscreen.',
    category: categories['Sports'],
    seller,
    price: 2495.00,
    discountPrice: 2195.00,
    stock: 20,
    images: [
      { url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800', publicId: 'peloton_1', alt: 'Peloton Bike+' },
    ],
    specifications: [
      { key: 'Screen', value: '23.8" HD Rotating Touchscreen' },
      { key: 'Resistance', value: '100 Magnetic Resistance Levels' },
      { key: 'Weight Capacity', value: '297 lbs' },
      { key: 'Flywheel', value: '23.3 lbs' },
      { key: 'Connectivity', value: 'WiFi, Bluetooth, ANT+' },
      { key: 'Audio', value: '26W Stereo Speakers' },
    ],
    tags: ['peloton', 'exercise-bike', 'fitness', 'cardio', 'home-gym'],
    isFeatured: true,
    ratings: 4.7,
    numReviews: 345,
    totalSold: 890,
  },
  {
    name: 'Nike Air Zoom Pegasus 41 Running Shoes',
    description: "The Nike Air Zoom Pegasus 41 brings explosive energy return with full-length Air Zoom units in the forefoot and heel. Designed for everyday running with a plush, cushioned ride.",
    shortDescription: 'Everyday running shoe with full-length Air Zoom cushioning.',
    category: categories['Sports'],
    seller,
    price: 130.00,
    discountPrice: 104.99,
    stock: 250,
    images: [
      { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800', publicId: 'nike_pegasus_1', alt: 'Nike Air Zoom Pegasus' },
    ],
    specifications: [
      { key: 'Upper', value: 'Engineered Mesh' },
      { key: 'Cushioning', value: 'React Foam + Zoom Air' },
      { key: 'Drop', value: '10mm' },
      { key: 'Weight', value: '10.2 oz (M9)' },
      { key: 'Sizes', value: 'US 6-15 (Men), US 5-12 (Women)' },
      { key: 'Colors', value: 'Multiple Colorways' },
    ],
    tags: ['nike', 'running', 'shoes', 'sneakers', 'sports'],
    isFeatured: false,
    ratings: 4.6,
    numReviews: 890,
    totalSold: 4500,
  },
  {
    name: 'Bowflex SelectTech 552 Adjustable Dumbbells (Pair)',
    description: "Replace 15 sets of weights with these innovative adjustable dumbbells. Dial system allows you to select weight from 5 to 52.5 pounds in 2.5-pound increments.",
    shortDescription: 'Adjustable dumbbells replacing 15 sets of weights.',
    category: categories['Sports'],
    seller,
    price: 429.00,
    discountPrice: 349.00,
    stock: 45,
    images: [
      { url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800', publicId: 'bowflex_1', alt: 'Bowflex Adjustable Dumbbells' },
    ],
    specifications: [
      { key: 'Weight Range', value: '5 - 52.5 lbs each' },
      { key: 'Adjustment', value: '2.5 lb increments' },
      { key: 'Replaces', value: '15 sets of weights' },
      { key: 'Dimensions', value: '15.75" x 8" x 9"' },
      { key: 'Warranty', value: '2 Years' },
    ],
    tags: ['dumbbells', 'bowflex', 'weights', 'strength', 'home-gym'],
    isFeatured: false,
    ratings: 4.7,
    numReviews: 1230,
    totalSold: 3200,
  },
  // BEAUTY
  {
    name: 'La Mer Crème de la Mer Moisturizing Cream 2oz',
    description: "The iconic moisturizer that started La Mer's legendary healing tradition. Powered by the miracle broth, this luxurious cream helps heal and transform skin, softening the look of lines.",
    shortDescription: 'Iconic luxury moisturizer with miracle broth healing formula.',
    category: categories['Beauty'],
    seller,
    price: 345.00,
    discountPrice: 0,
    stock: 60,
    images: [
      { url: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800', publicId: 'lamer_cream_1', alt: 'La Mer Moisturizing Cream' },
    ],
    specifications: [
      { key: 'Size', value: '2 fl. oz. / 60 ml' },
      { key: 'Skin Type', value: 'All Skin Types' },
      { key: 'Key Ingredient', value: 'Miracle Broth™' },
      { key: 'Texture', value: 'Rich, thick cream' },
      { key: 'Usage', value: 'Morning and Night' },
    ],
    tags: ['skincare', 'moisturizer', 'la-mer', 'luxury', 'cream'],
    isFeatured: true,
    ratings: 4.8,
    numReviews: 567,
    totalSold: 1890,
  },
  {
    name: "Dyson Airwrap Multi-Styler Complete",
    description: "The Dyson Airwrap multi-styler uses air instead of extreme heat to curl, wave, smooth and dry. Achieve salon-quality results at home with multiple attachments for every hair type.",
    shortDescription: 'Complete multi-styler that curls and dries with air, not heat.',
    category: categories['Beauty'],
    seller,
    price: 599.99,
    discountPrice: 549.99,
    stock: 35,
    images: [
      { url: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=800', publicId: 'dyson_airwrap_1', alt: 'Dyson Airwrap' },
    ],
    specifications: [
      { key: 'Wattage', value: '1300W' },
      { key: 'Voltage', value: '110-120V' },
      { key: 'Temperature Settings', value: '3 settings' },
      { key: 'Barrel Sizes', value: '1.2" and 1.6"' },
      { key: 'Attachments', value: '6 attachments included' },
      { key: 'Cable Length', value: '2.7m' },
    ],
    tags: ['dyson', 'hair-styler', 'curler', 'beauty', 'hair-care'],
    isFeatured: true,
    ratings: 4.6,
    numReviews: 234,
    totalSold: 780,
  },
  {
    name: "Charlotte Tilbury Pillow Talk Lip Kit",
    description: "The iconic Pillow Talk Lip Kit includes the best-selling Matte Revolution Lipstick and Lip Liner. The perfect nude-pink for every skin tone. As seen on runways and red carpets worldwide.",
    shortDescription: 'Iconic nude-pink lip kit with lipstick and liner.',
    category: categories['Beauty'],
    seller,
    price: 59.00,
    discountPrice: 0,
    stock: 150,
    images: [
      { url: 'https://images.unsplash.com/photo-1586495777744-4e6232bf6cee?w=800', publicId: 'ct_pillowtalk_1', alt: 'Charlotte Tilbury Lip Kit' },
    ],
    specifications: [
      { key: 'Contents', value: 'Matte Revolution Lipstick + Lip Liner' },
      { key: 'Shade', value: 'Pillow Talk (nude-pink)' },
      { key: 'Finish', value: 'Matte' },
      { key: 'Longevity', value: 'Up to 6 hours' },
      { key: 'Suitable For', value: 'All skin tones' },
    ],
    tags: ['charlotte-tilbury', 'lipstick', 'makeup', 'beauty', 'lip-kit'],
    isFeatured: false,
    ratings: 4.9,
    numReviews: 789,
    totalSold: 3400,
  },
  {
    name: 'The Ordinary Skincare Starter Routine Set',
    description: 'A comprehensive skincare set including Hyaluronic Acid 2% + B5, Niacinamide 10% + Zinc 1%, Retinol 0.5% in Squalane, and Natural Moisturizing Factors + HA. Science-backed skincare at an accessible price.',
    shortDescription: 'Science-backed 4-piece starter skincare routine set.',
    category: categories['Beauty'],
    seller,
    price: 52.00,
    discountPrice: 44.99,
    stock: 200,
    images: [
      { url: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800', publicId: 'ordinary_set_1', alt: 'The Ordinary Skincare Set' },
    ],
    specifications: [
      { key: 'Contents', value: '4 Full-Size Products' },
      { key: 'Includes', value: 'Hyaluronic Acid, Niacinamide, Retinol, Moisturizer' },
      { key: 'Skin Type', value: 'All Skin Types' },
      { key: 'Brand', value: 'The Ordinary' },
      { key: 'Cruelty Free', value: 'Yes' },
      { key: 'Vegan', value: 'Yes' },
    ],
    tags: ['the-ordinary', 'skincare', 'serum', 'routine', 'beauty'],
    isFeatured: false,
    ratings: 4.7,
    numReviews: 1120,
    totalSold: 5600,
  },
];

// ─── Main Seed Function ────────────────────────────────────────────────────
const seedDatabase = async () => {
  try {
    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      Category.deleteMany({}),
      Product.deleteMany({}),
    ]);

    console.log('👤 Creating users...');
    const createdUsers = await User.create(users);
    const adminUser = createdUsers.find((u) => u.role === 'admin');
    const sellerUser = createdUsers.find((u) => u.role === 'seller');

    console.log(`✅ Created ${createdUsers.length} users`);
    console.log(`   Admin: ${adminUser.email} / Admin@123`);
    createdUsers
      .filter((u) => u.role === 'customer')
      .forEach((u) => console.log(`   Customer: ${u.email} / Customer@123`));
    console.log(`   Seller: ${sellerUser.email} / Seller@123`);

    console.log('📂 Creating categories...');
    const createdCategories = await Category.create(categoriesData);
    const categoryMap = {};
    createdCategories.forEach((cat) => {
      categoryMap[cat.name] = cat._id;
    });
    console.log(`✅ Created ${createdCategories.length} categories`);

    console.log('📦 Creating products...');
    const productsToCreate = createProductsData(categoryMap, adminUser._id);
    const createdProducts = await Product.create(productsToCreate);
    console.log(`✅ Created ${createdProducts.length} products`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('═══════════════════════════════════════════');
    console.log('📊 Summary:');
    console.log(`   Users: ${createdUsers.length}`);
    console.log(`   Categories: ${createdCategories.length}`);
    console.log(`   Products: ${createdProducts.length}`);
    console.log('═══════════════════════════════════════════');
    console.log('\n🔑 Login Credentials:');
    console.log('   Admin: admin@store.com / Admin@123');
    console.log('   Customer 1: john@example.com / Customer@123');
    console.log('   Customer 2: jane@example.com / Customer@123');
    console.log('   Seller: seller@store.com / Seller@123');

    // Do not close connection if called from another module
    if (require.main === module) {
      await mongoose.connection.close();
      process.exit(0);
    }
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    console.error(error);
    if (require.main === module) {
      await mongoose.connection.close();
      process.exit(1);
    } else {
      throw error;
    }
  }
};

if (require.main === module) {
  connectDB().then(() => {
    seedDatabase();
  });
}

module.exports = { seedDatabase };

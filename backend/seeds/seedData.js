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

  // ADDITIONAL REALISTIC PRODUCTS
  {
    name: 'Apple Watch Ultra 2 GPS + Cellular',
    description: 'Built for endurance, adventure, and everyday performance. The Apple Watch Ultra 2 features an even brighter display, longer battery life, and advanced health tracking for athletes and explorers.',
    shortDescription: 'Rugged smartwatch for fitness, diving, and outdoor adventures.',
    category: categories['Electronics'],
    seller,
    price: 799.99,
    discountPrice: 699.99,
    stock: 75,
    images: [
      { url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800', publicId: 'apple_watch_ultra_2', alt: 'Apple Watch Ultra 2' },
    ],
    specifications: [
      { key: 'Display', value: '49mm Retina LTPO OLED' },
      { key: 'Battery Life', value: 'Up to 36 hours' },
      { key: 'Water Resistance', value: '100m' },
      { key: 'Connectivity', value: 'GPS + Cellular' },
      { key: 'Health Features', value: 'Heart rate, ECG, sleep, temperature' },
    ],
    tags: ['apple-watch', 'smartwatch', 'fitness', 'outdoor', 'electronics'],
    isFeatured: true,
    ratings: 4.8,
    numReviews: 480,
    totalSold: 1800,
  },
  {
    name: 'Canon EOS R10 Mirrorless Camera',
    description: 'Capture cinematic moments with the Canon EOS R10. Designed for creators on the move, this lightweight mirrorless camera delivers crisp 24.2MP images and smooth 4K video performance.',
    shortDescription: 'Compact mirrorless camera for creators and travel photographers.',
    category: categories['Electronics'],
    seller,
    price: 999.99,
    discountPrice: 899.99,
    stock: 44,
    images: [
      { url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800', publicId: 'canon_eos_r10', alt: 'Canon EOS R10 camera' },
    ],
    specifications: [
      { key: 'Sensor', value: '24.2MP APS-C CMOS' },
      { key: 'Video', value: '4K UHD up to 30fps' },
      { key: 'Autofocus', value: 'Dual Pixel CMOS AF II' },
      { key: 'Stabilization', value: 'IBIS' },
      { key: 'Lens Mount', value: 'RF Mount' },
    ],
    tags: ['camera', 'canon', 'mirrorless', 'photography', 'creator'],
    isFeatured: true,
    ratings: 4.7,
    numReviews: 320,
    totalSold: 840,
  },
  {
    name: 'Sony PlayStation 5 Digital Edition',
    description: 'Experience lightning-fast load times, stunning 4K graphics, and immersive 3D audio with the PlayStation 5. Ideal for next-gen gaming at home.',
    shortDescription: 'Next-gen console with ultra-fast performance and rich visuals.',
    category: categories['Electronics'],
    seller,
    price: 449.99,
    discountPrice: 399.99,
    stock: 90,
    images: [
      { url: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800', publicId: 'ps5_console', alt: 'Sony PlayStation 5' },
    ],
    specifications: [
      { key: 'CPU', value: 'AMD Zen 2' },
      { key: 'GPU', value: 'RDNA 2' },
      { key: 'Storage', value: '825GB SSD' },
      { key: 'Resolution', value: '4K' },
      { key: 'Controller', value: 'DualSense Wireless' },
    ],
    tags: ['playstation', 'gaming', 'console', 'sony', 'electronics'],
    isFeatured: false,
    ratings: 4.9,
    numReviews: 610,
    totalSold: 2900,
  },
  {
    name: 'Patagonia Nano Puff Jacket',
    description: 'An ultra-lightweight insulated jacket designed for cold-weather comfort and everyday movement. Made with recycled materials and a durable water-repellent finish.',
    shortDescription: 'Warm lightweight insulated winter jacket for everyday wear.',
    category: categories['Clothing'],
    seller,
    price: 249.00,
    discountPrice: 209.99,
    stock: 95,
    images: [
      { url: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800', publicId: 'patagonia_jacket', alt: 'Patagonia Nano Puff Jacket' },
    ],
    specifications: [
      { key: 'Material', value: 'Recycled nylon shell' },
      { key: 'Insulation', value: 'Plumafill synthetic' },
      { key: 'Fit', value: 'Regular fit' },
      { key: 'Colors', value: 'Black, Forest, Glacier' },
      { key: 'Features', value: 'Water resistant, packable' },
    ],
    tags: ['patagonia', 'jacket', 'winter', 'outdoor', 'clothing'],
    isFeatured: true,
    ratings: 4.7,
    numReviews: 265,
    totalSold: 1100,
  },
  {
    name: 'Adidas Ultraboost Light Sneakers',
    description: 'Designed for all-day comfort and energetic movement, these running sneakers combine responsive cushioning with breathable knit uppers and a street-ready design.',
    shortDescription: 'Responsive everyday running sneakers with breathable knit support.',
    category: categories['Clothing'],
    seller,
    price: 180.00,
    discountPrice: 149.99,
    stock: 140,
    images: [
      { url: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800', publicId: 'adidas_ultraboost', alt: 'Adidas Ultraboost Light Sneakers' },
    ],
    specifications: [
      { key: 'Upper', value: 'Engineered knit' },
      { key: 'Midsole', value: 'Boost foam' },
      { key: 'Support', value: 'Heel counter and support frame' },
      { key: 'Sizes', value: 'US 6-12' },
      { key: 'Colors', value: 'Core Black, Cloud White, Solar Red' },
    ],
    tags: ['adidas', 'sneakers', 'running', 'sport', 'clothing'],
    isFeatured: false,
    ratings: 4.6,
    numReviews: 540,
    totalSold: 2450,
  },
  {
    name: 'Deep Work: Rules for Focused Success in a Distracted World',
    description: 'A practical guide for cultivating deep concentration in a noisy world. Learn how to produce better work, build meaningful habits, and protect your time.',
    shortDescription: 'A practical guide to better focus and more meaningful work.',
    category: categories['Books'],
    seller,
    price: 19.99,
    discountPrice: 14.99,
    stock: 330,
    images: [
      { url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800', publicId: 'deep_work_book', alt: 'Deep Work book cover' },
    ],
    specifications: [
      { key: 'Author', value: 'Cal Newport' },
      { key: 'Format', value: 'Paperback' },
      { key: 'Pages', value: '296' },
      { key: 'Genre', value: 'Productivity / Professional Development' },
      { key: 'Language', value: 'English' },
    ],
    tags: ['productivity', 'focus', 'deep-work', 'books', 'success'],
    isFeatured: true,
    ratings: 4.8,
    numReviews: 1180,
    totalSold: 6100,
  },
  {
    name: 'The Alchemist',
    description: 'A timeless global bestseller about courage, destiny, and following your dreams. A beautifully written story that inspires readers to pursue what truly matters.',
    shortDescription: 'A timeless inspirational novel about finding purpose and courage.',
    category: categories['Books'],
    seller,
    price: 13.99,
    discountPrice: 9.99,
    stock: 440,
    images: [
      { url: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800', publicId: 'the_alchemist_book', alt: 'The Alchemist book' },
    ],
    specifications: [
      { key: 'Author', value: 'Paulo Coelho' },
      { key: 'Format', value: 'Paperback' },
      { key: 'Pages', value: '208' },
      { key: 'Genre', value: 'Fiction / Inspirational' },
      { key: 'Language', value: 'English' },
    ],
    tags: ['fiction', 'inspiration', 'alchemist', 'classic', 'books'],
    isFeatured: false,
    ratings: 4.9,
    numReviews: 1540,
    totalSold: 8200,
  },
  {
    name: 'Vitamix Ascent Series Blender',
    description: 'Powerful blending performance for smoothies, soups, nut butters, and frozen desserts. Built to handle tough ingredients with precision and consistency.',
    shortDescription: 'High-performance blender for everyday kitchen prep and healthy recipes.',
    category: categories['Home & Kitchen'],
    seller,
    price: 549.99,
    discountPrice: 449.99,
    stock: 56,
    images: [
      { url: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800', publicId: 'vitamix_blender', alt: 'Vitamix blender on kitchen counter' },
    ],
    specifications: [
      { key: 'Power', value: '2.2 HP' },
      { key: 'Capacity', value: '64 oz' },
      { key: 'Speed Settings', value: '10 variable speeds' },
      { key: 'Material', value: 'BPA-free pitcher' },
      { key: 'Warranty', value: '10 years' },
    ],
    tags: ['vitamix', 'blender', 'smoothie', 'kitchen', 'home'],
    isFeatured: true,
    ratings: 4.8,
    numReviews: 620,
    totalSold: 1900,
  },
  {
    name: 'Philips Air Fryer XXL',
    description: 'Enjoy crispy, evenly cooked meals with less oil and less mess. The Philips Air Fryer XXL is perfect for family dinners, snacks, and healthy weekday meals.',
    shortDescription: 'Large-capacity air fryer for healthier family meals.',
    category: categories['Home & Kitchen'],
    seller,
    price: 219.99,
    discountPrice: 189.99,
    stock: 88,
    images: [
      { url: 'https://images.unsplash.com/photo-1586201375761-83865001a7c8?w=800', publicId: 'philips_air_fryer', alt: 'Philips Air Fryer XXL' },
    ],
    specifications: [
      { key: 'Capacity', value: '7 qt' },
      { key: 'Cooking Technology', value: 'Rapid Air' },
      { key: 'Preset Programs', value: '8 presets' },
      { key: 'Dishwasher Safe', value: 'Yes' },
      { key: 'Power', value: '1725W' },
    ],
    tags: ['air-fryer', 'philips', 'healthy-cooking', 'appliance', 'home'],
    isFeatured: false,
    ratings: 4.7,
    numReviews: 410,
    totalSold: 1500,
  },
  {
    name: 'Hydro Flask Wide Mouth Water Bottle',
    description: 'Keep beverages cold for up to 24 hours or hot for up to 12 hours with this durable stainless-steel bottle. Designed for workouts, travel, and daily hydration.',
    shortDescription: 'Insulated stainless-steel bottle for all-day hydration.',
    category: categories['Sports'],
    seller,
    price: 39.95,
    discountPrice: 29.95,
    stock: 210,
    images: [
      { url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800', publicId: 'hydro_flask_bottle', alt: 'Hydro Flask water bottle' },
    ],
    specifications: [
      { key: 'Capacity', value: '24 oz' },
      { key: 'Material', value: 'Stainless Steel' },
      { key: 'Insulation', value: 'Double-wall vacuum' },
      { key: 'Leakproof', value: 'Yes' },
      { key: 'Colors', value: 'Strawberry, Sage, Black' },
    ],
    tags: ['hydro-flask', 'water-bottle', 'hydration', 'sports', 'fitness'],
    isFeatured: false,
    ratings: 4.8,
    numReviews: 730,
    totalSold: 3200,
  },
  {
    name: 'Manduka PRO Yoga Mat',
    description: 'A premium non-slip yoga mat built for stability and comfort. Ideal for yoga, Pilates, and strength workouts in the studio or at home.',
    shortDescription: 'Premium non-slip yoga mat for home workouts and studio sessions.',
    category: categories['Sports'],
    seller,
    price: 128.00,
    discountPrice: 99.99,
    stock: 120,
    images: [
      { url: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800', publicId: 'manduka_yoga_mat', alt: 'Manduka PRO yoga mat' },
    ],
    specifications: [
      { key: 'Thickness', value: '6 mm' },
      { key: 'Material', value: 'PVC' },
      { key: 'Grip', value: 'Non-slip textured surface' },
      { key: 'Weight', value: '7.5 lbs' },
      { key: 'Use', value: 'Yoga, Pilates, fitness' },
    ],
    tags: ['yoga', 'mat', 'pilates', 'fitness', 'sports'],
    isFeatured: true,
    ratings: 4.7,
    numReviews: 390,
    totalSold: 1750,
  },
  {
    name: "Fenty Beauty Pro Filt'r Soft Matte Foundation",
    description: 'A soft matte, buildable foundation that delivers medium-to-full coverage with a natural-looking finish. Designed to melt effortlessly into the skin.',
    shortDescription: 'Buildable soft matte foundation with natural-looking coverage.',
    category: categories['Beauty'],
    seller,
    price: 40.00,
    discountPrice: 34.99,
    stock: 180,
    images: [
      { url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800', publicId: 'fenty_foundation', alt: 'Fenty Beauty foundation' },
    ],
    specifications: [
      { key: 'Coverage', value: 'Medium to Full' },
      { key: 'Finish', value: 'Soft Matte' },
      { key: 'Shade Range', value: '50 shades' },
      { key: 'Skin Type', value: 'All skin types' },
      { key: 'Cruelty Free', value: 'Yes' },
    ],
    tags: ['fenty', 'foundation', 'makeup', 'beauty', 'soft-matte'],
    isFeatured: true,
    ratings: 4.9,
    numReviews: 900,
    totalSold: 3700,
  },
  {
    name: 'Kérastase Elixir Ultime Hair Oil',
    description: 'A lightweight nourishing oil that smooths, adds shine, and protects hair from heat and dryness. Perfect for all hair types needing softness and radiance.',
    shortDescription: 'Nourishing hair oil for shine, smoothness, and heat protection.',
    category: categories['Beauty'],
    seller,
    price: 58.00,
    discountPrice: 46.99,
    stock: 150,
    images: [
      { url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800', publicId: 'kerastase_hair_oil', alt: 'Kérastase hair oil' },
    ],
    specifications: [
      { key: 'Hair Type', value: 'All hair types' },
      { key: 'Texture', value: 'Lightweight serum oil' },
      { key: 'Benefits', value: 'Shine, smoothness, heat protection' },
      { key: 'Size', value: '3.4 fl. oz.' },
      { key: 'Brand', value: 'Kérastase' },
    ],
    tags: ['hair-oil', 'kerastase', 'beauty', 'haircare', 'shine'],
    isFeatured: false,
    ratings: 4.8,
    numReviews: 540,
    totalSold: 2200,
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

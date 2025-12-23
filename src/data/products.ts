import { Product, Category, CategoryInfo } from '@/types/product';

export const categories: CategoryInfo[] = [
  { id: 'electronics', name: 'Electronics', icon: 'Laptop', description: 'Gadgets & Tech', productCount: 100 },
  { id: 'fashion', name: 'Fashion', icon: 'Shirt', description: 'Clothing & Apparel', productCount: 100 },
  { id: 'home', name: 'Home & Garden', icon: 'Home', description: 'Decor & Living', productCount: 100 },
  { id: 'sports', name: 'Sports', icon: 'Dumbbell', description: 'Fitness & Outdoors', productCount: 100 },
  { id: 'beauty', name: 'Beauty', icon: 'Sparkles', description: 'Skincare & Makeup', productCount: 100 },
  { id: 'books', name: 'Books', icon: 'BookOpen', description: 'Reading & Media', productCount: 100 },
  { id: 'toys', name: 'Toys & Games', icon: 'Gamepad2', description: 'Fun & Entertainment', productCount: 100 },
  { id: 'food', name: 'Food & Drinks', icon: 'Coffee', description: 'Gourmet & Beverages', productCount: 100 },
  { id: 'jewelry', name: 'Jewelry', icon: 'Gem', description: 'Watches & Accessories', productCount: 100 },
  { id: 'automotive', name: 'Automotive', icon: 'Car', description: 'Vehicles & Parts', productCount: 100 },
];

const productNames: Record<Category, string[]> = {
  electronics: ['Wireless Headphones', 'Smart Watch', 'Laptop Stand', 'USB-C Hub', 'Mechanical Keyboard', 'Gaming Mouse', 'Portable Charger', '4K Monitor', 'Webcam Pro', 'Bluetooth Speaker'],
  fashion: ['Leather Jacket', 'Denim Jeans', 'Cotton T-Shirt', 'Wool Sweater', 'Silk Scarf', 'Canvas Sneakers', 'Linen Blazer', 'Cashmere Cardigan', 'Vintage Dress', 'Tailored Pants'],
  home: ['Ceramic Vase', 'Linen Curtains', 'Velvet Cushion', 'Oak Coffee Table', 'Pendant Light', 'Woven Rug', 'Plant Pot Set', 'Wall Mirror', 'Scented Candle', 'Throw Blanket'],
  sports: ['Yoga Mat', 'Resistance Bands', 'Running Shoes', 'Fitness Tracker', 'Protein Shaker', 'Gym Bag', 'Cycling Gloves', 'Tennis Racket', 'Swimming Goggles', 'Foam Roller'],
  beauty: ['Face Serum', 'Moisturizer', 'Lipstick Set', 'Eye Cream', 'Hair Oil', 'Makeup Brushes', 'Perfume', 'Body Lotion', 'Face Mask', 'Nail Polish'],
  books: ['Mystery Novel', 'Self-Help Guide', 'Cookbook', 'Biography', 'Science Fiction', 'Art Book', 'Travel Guide', 'Poetry Collection', 'Business Strategy', 'History Book'],
  toys: ['Building Blocks', 'Remote Control Car', 'Board Game', 'Puzzle Set', 'Action Figure', 'Plush Toy', 'Art Kit', 'Science Set', 'Doll House', 'Card Game'],
  food: ['Organic Coffee', 'Dark Chocolate', 'Olive Oil', 'Honey Jar', 'Tea Collection', 'Dried Fruits', 'Artisan Pasta', 'Spice Set', 'Wine Selection', 'Snack Box'],
  jewelry: ['Gold Necklace', 'Diamond Ring', 'Pearl Earrings', 'Silver Bracelet', 'Luxury Watch', 'Gemstone Pendant', 'Cufflinks', 'Anklet', 'Brooch Pin', 'Chain Bracelet'],
  automotive: ['Car Cover', 'Dash Camera', 'Floor Mats', 'Phone Mount', 'LED Headlights', 'Seat Cushion', 'Tire Inflator', 'Car Vacuum', 'Sun Shade', 'Air Freshener'],
};

const adjectives = ['Premium', 'Luxury', 'Classic', 'Modern', 'Elegant', 'Vintage', 'Professional', 'Deluxe', 'Essential', 'Signature'];
const materials = ['Pro', 'Elite', 'Plus', 'Ultra', 'Max', 'Prime', 'Supreme', 'Master', 'Royal', 'Grand'];

const productImages: Record<Category, string> = {
  electronics: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
  fashion: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop',
  home: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
  sports: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
  beauty: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop',
  books: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop',
  toys: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=400&fit=crop',
  food: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=400&fit=crop',
  jewelry: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop',
  automotive: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=400&fit=crop',
};

const generateProduct = (id: number, category: Category): Product => {
  const baseName = productNames[category][id % 10];
  const adjective = adjectives[Math.floor(id / 10) % 10];
  const material = materials[Math.floor(id / 100) % 10];
  
  const basePrice = Math.floor(Math.random() * 500) + 20;
  const hasDiscount = Math.random() > 0.7;
  
  return {
    id: `${category}-${id}`,
    name: `${adjective} ${baseName} ${material}`,
    description: `High-quality ${baseName.toLowerCase()} crafted with premium materials. Perfect for everyday use with exceptional durability and style.`,
    price: hasDiscount ? Math.floor(basePrice * 0.8) : basePrice,
    originalPrice: hasDiscount ? basePrice : undefined,
    category,
    image: productImages[category],
    rating: Math.round((3.5 + Math.random() * 1.5) * 10) / 10,
    reviews: Math.floor(Math.random() * 500) + 10,
    inStock: Math.random() > 0.1,
    tags: [category, adjective.toLowerCase(), baseName.split(' ')[0].toLowerCase()],
  };
};

export const generateProducts = (): Product[] => {
  const products: Product[] = [];
  const categoryList: Category[] = ['electronics', 'fashion', 'home', 'sports', 'beauty', 'books', 'toys', 'food', 'jewelry', 'automotive'];
  
  categoryList.forEach((category) => {
    for (let i = 0; i < 100; i++) {
      products.push(generateProduct(i, category));
    }
  });
  
  // Shuffle products
  for (let i = products.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [products[i], products[j]] = [products[j], products[i]];
  }
  
  return products;
};

export const allProducts = generateProducts();

export const getProductsByCategory = (category: Category): Product[] => {
  return allProducts.filter((p) => p.category === category);
};

export const getProductById = (id: string): Product | undefined => {
  return allProducts.find((p) => p.id === id);
};

export const searchProducts = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase();
  return allProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.tags.some((t) => t.includes(lowerQuery))
  );
};

export const getFeaturedProducts = (): Product[] => {
  return allProducts.filter((p) => p.rating >= 4.5).slice(0, 8);
};

export const getDiscountedProducts = (): Product[] => {
  return allProducts.filter((p) => p.originalPrice !== undefined).slice(0, 12);
};

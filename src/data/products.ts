import { Product, Category, CategoryInfo } from '@/types/product';

export const categories: CategoryInfo[] = [
  { id: 'electronics', name: 'Electronics', icon: 'Laptop', description: 'Gadgets & Tech', productCount: 100 },
  { id: 'fashion', name: 'Fashion', icon: 'Shirt', description: 'Clothing & Apparel', productCount: 100 },
  { id: 'home', name: 'Home & Kitchen', icon: 'Home', description: 'Decor & Appliances', productCount: 100 },
  { id: 'sports', name: 'Sports & Fitness', icon: 'Dumbbell', description: 'Fitness & Outdoors', productCount: 100 },
  { id: 'beauty', name: 'Beauty & Health', icon: 'Sparkles', description: 'Skincare & Wellness', productCount: 100 },
  { id: 'books', name: 'Books & Stationery', icon: 'BookOpen', description: 'Reading & Office', productCount: 100 },
  { id: 'toys', name: 'Toys & Baby', icon: 'Gamepad2', description: 'Kids & Games', productCount: 100 },
  { id: 'food', name: 'Grocery & Gourmet', icon: 'Coffee', description: 'Food & Beverages', productCount: 100 },
  { id: 'jewelry', name: 'Jewellery & Watches', icon: 'Gem', description: 'Gold & Accessories', productCount: 100 },
  { id: 'automotive', name: 'Automotive', icon: 'Car', description: 'Vehicles & Parts', productCount: 100 },
];

const productNames: Record<Category, string[]> = {
  electronics: ['Wireless Earbuds', 'Smart Watch', 'Power Bank', 'USB-C Charger', 'Bluetooth Speaker', 'Gaming Mouse', 'Laptop Stand', 'LED Monitor', 'Webcam HD', 'Tablet Stand'],
  fashion: ['Silk Saree', 'Kurta Pyjama', 'Cotton Kurti', 'Lehenga Choli', 'Sherwani', 'Anarkali Suit', 'Palazzo Pants', 'Ethnic Dupatta', 'Nehru Jacket', 'Designer Blouse'],
  home: ['Brass Diya Set', 'Copper Water Bottle', 'Marble Chakla', 'Steel Pressure Cooker', 'Tawa Non-Stick', 'Spice Box Masala', 'Cotton Bedsheet', 'Pooja Thali', 'Jute Doormat', 'Terracotta Planter'],
  sports: ['Yoga Mat', 'Cricket Bat', 'Badminton Racket', 'Fitness Band', 'Protein Shaker', 'Gym Gloves', 'Football Shoes', 'Carrom Board', 'Skipping Rope', 'Dumbbell Set'],
  beauty: ['Kumkumadi Oil', 'Ubtan Face Pack', 'Herbal Shampoo', 'Kajal Pencil', 'Sindoor Box', 'Mehendi Cone', 'Rose Water Spray', 'Coconut Hair Oil', 'Aloe Vera Gel', 'Turmeric Cream'],
  books: ['NCERT Textbook', 'UPSC Guide', 'Bhagavad Gita', 'Recipe Book', 'Hindi Novel', 'IIT JEE Prep', 'Children Stories', 'Yoga Manual', 'Business Strategy', 'Art of Living'],
  toys: ['Wooden Toys Set', 'Ludo Board Game', 'Remote Car', 'Building Blocks', 'Doll House', 'Krishna Idol', 'Puppet Set', 'Colour Kit', 'Chess Board', 'Kite Set'],
  food: ['Darjeeling Tea', 'Basmati Rice', 'Alphonso Mango Pulp', 'Kashmiri Saffron', 'Organic Honey', 'Dry Fruit Box', 'Pickle Aachar', 'Ghee Pure', 'Masala Spice Set', 'Papad Pack'],
  jewelry: ['Gold Mangalsutra', 'Diamond Earrings', 'Pearl Necklace', 'Silver Anklet', 'Kundan Bangles', 'Temple Jewellery', 'Nose Pin', 'Maang Tikka', 'Oxidized Jhumkas', 'Bridal Set'],
  automotive: ['Car Seat Cover', 'Dash Camera', 'Bike Helmet', 'Floor Mats', 'Phone Mount', 'Perfume Freshener', 'Tyre Inflator', 'Bike Cover', 'LED Lights', 'Steering Cover'],
};

const adjectives = ['Premium', 'Royal', 'Traditional', 'Designer', 'Handcrafted', 'Authentic', 'Pure', 'Classic', 'Heritage', 'Exclusive'];
const materials = ['Pro', 'Elite', 'Plus', 'Deluxe', 'Supreme', 'Grand', 'Imperial', 'Regal', 'Vintage', 'Signature'];

const productImages: Record<Category, string> = {
  electronics: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
  fashion: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=400&fit=crop',
  home: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
  sports: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
  beauty: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop',
  books: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop',
  toys: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=400&fit=crop',
  food: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=400&fit=crop',
  jewelry: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop',
  automotive: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=400&fit=crop',
};

const generateProduct = (id: number, category: Category): Product => {
  const baseName = productNames[category][id % 10];
  const adjective = adjectives[Math.floor(id / 10) % 10];
  const material = materials[Math.floor(id / 100) % 10];
  
  // Indian price range (₹200 - ₹50,000)
  const basePrice = Math.floor(Math.random() * 49800) + 200;
  const hasDiscount = Math.random() > 0.6;
  
  return {
    id: `${category}-${id}`,
    name: `${adjective} ${baseName} ${material}`,
    description: `High-quality ${baseName.toLowerCase()} made with authentic Indian craftsmanship. Perfect for everyday use with exceptional durability and traditional elegance.`,
    price: hasDiscount ? Math.floor(basePrice * 0.75) : basePrice,
    originalPrice: hasDiscount ? basePrice : undefined,
    category,
    image: productImages[category],
    rating: Math.round((3.5 + Math.random() * 1.5) * 10) / 10,
    reviews: Math.floor(Math.random() * 5000) + 50,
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

// Format price in Indian Rupees
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
};

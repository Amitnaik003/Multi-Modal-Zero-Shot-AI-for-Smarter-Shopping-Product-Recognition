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

// Multiple images per category for variety
const productImagesByCategory: Record<Category, string[]> = {
  electronics: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop', // headphones
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop', // smartwatch
    'https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?w=400&h=400&fit=crop', // power bank
    'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop', // charger
    'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop', // speaker
    'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop', // gaming mouse
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop', // laptop stand
    'https://images.unsplash.com/photo-1527443060795-0402a18106c2?w=400&h=400&fit=crop', // monitor
    'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=400&h=400&fit=crop', // webcam
    'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop', // tablet
  ],
  fashion: [
    'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=400&fit=crop', // saree
    'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=400&fit=crop', // kurta
    'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=400&fit=crop', // kurti
    'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=400&h=400&fit=crop', // lehenga
    'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=400&fit=crop', // sherwani
    'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop', // anarkali
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=400&fit=crop', // palazzo
    'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&h=400&fit=crop', // dupatta
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop', // jacket
    'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=400&h=400&fit=crop', // blouse
  ],
  home: [
    'https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=400&h=400&fit=crop', // diya
    'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop', // copper bottle
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop', // kitchen
    'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop', // pressure cooker
    'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400&h=400&fit=crop', // pan
    'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=400&fit=crop', // spices
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=400&fit=crop', // bedsheet
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop', // pooja
    'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=400&h=400&fit=crop', // doormat
    'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=400&fit=crop', // planter
  ],
  sports: [
    'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop', // yoga mat
    'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&h=400&fit=crop', // cricket bat
    'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=400&h=400&fit=crop', // badminton
    'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop', // fitness band
    'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400&h=400&fit=crop', // shaker
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop', // gym
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop', // shoes
    'https://images.unsplash.com/photo-1611251135345-18c56206b863?w=400&h=400&fit=crop', // carrom
    'https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=400&h=400&fit=crop', // rope
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=400&fit=crop', // dumbbell
  ],
  beauty: [
    'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=400&h=400&fit=crop', // oil
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop', // face pack
    'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=400&h=400&fit=crop', // shampoo
    'https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=400&h=400&fit=crop', // kajal
    'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=400&fit=crop', // makeup
    'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400&h=400&fit=crop', // mehendi
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop', // rose water
    'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400&h=400&fit=crop', // hair oil
    'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400&h=400&fit=crop', // aloe vera
    'https://images.unsplash.com/photo-1570194065650-d99fb4b38b17?w=400&h=400&fit=crop', // cream
  ],
  books: [
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop', // textbook
    'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=400&fit=crop', // study guide
    'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=400&fit=crop', // religious
    'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop', // recipe
    'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&h=400&fit=crop', // novel
    'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=400&fit=crop', // prep book
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop', // children
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop', // manual
    'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=400&fit=crop', // business
    'https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?w=400&h=400&fit=crop', // self help
  ],
  toys: [
    'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=400&fit=crop', // wooden toys
    'https://images.unsplash.com/photo-1611891487122-207579d67d98?w=400&h=400&fit=crop', // board game
    'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=400&h=400&fit=crop', // remote car
    'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=400&fit=crop', // blocks
    'https://images.unsplash.com/photo-1567289349878-9d5f5f4d94b8?w=400&h=400&fit=crop', // doll house
    'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400&h=400&fit=crop', // idol
    'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400&h=400&fit=crop', // puppet
    'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400&h=400&fit=crop', // art kit
    'https://images.unsplash.com/photo-1586165368502-1bad197a6461?w=400&h=400&fit=crop', // chess
    'https://images.unsplash.com/photo-1509281373149-e957c6296406?w=400&h=400&fit=crop', // kite
  ],
  food: [
    'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop', // tea
    'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop', // rice
    'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=400&h=400&fit=crop', // mango
    'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=400&fit=crop', // saffron
    'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=400&fit=crop', // honey
    'https://images.unsplash.com/photo-1548907040-4baa42d10919?w=400&h=400&fit=crop', // dry fruits
    'https://images.unsplash.com/photo-1599599810694-b5b37304c041?w=400&h=400&fit=crop', // pickle
    'https://images.unsplash.com/photo-1631236310780-b2fe60b52b06?w=400&h=400&fit=crop', // ghee
    'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=400&fit=crop', // spices
    'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=400&h=400&fit=crop', // papad
  ],
  jewelry: [
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop', // mangalsutra
    'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop', // earrings
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop', // necklace
    'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400&h=400&fit=crop', // anklet
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop', // bangles
    'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=400&h=400&fit=crop', // temple
    'https://images.unsplash.com/photo-1630019852942-f89202989a59?w=400&h=400&fit=crop', // nose pin
    'https://images.unsplash.com/photo-1610694955371-d4a3e0ce4b52?w=400&h=400&fit=crop', // maang tikka
    'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400&h=400&fit=crop', // jhumkas
    'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop', // bridal set
  ],
  automotive: [
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop', // seat cover
    'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=400&h=400&fit=crop', // dash cam
    'https://images.unsplash.com/photo-1558618047-f4b511a955e4?w=400&h=400&fit=crop', // helmet
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=400&fit=crop', // car
    'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=400&fit=crop', // phone mount
    'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&h=400&fit=crop', // perfume
    'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=400&fit=crop', // tyre
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=400&fit=crop', // bike cover
    'https://images.unsplash.com/photo-1558618107-d6e02ffd6c39?w=400&h=400&fit=crop', // led lights
    'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=400&fit=crop', // steering
  ],
};

// Get image based on product index within category
const getProductImage = (category: Category, index: number): string => {
  const images = productImagesByCategory[category];
  return images[index % images.length];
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
    image: getProductImage(category, id),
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

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: Category;
  image: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  tags: string[];
}

export type Category = 
  | 'electronics'
  | 'fashion'
  | 'home'
  | 'sports'
  | 'beauty'
  | 'books'
  | 'toys'
  | 'food'
  | 'jewelry'
  | 'automotive';

export interface CategoryInfo {
  id: Category;
  name: string;
  icon: string;
  description: string;
  productCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
}

export enum Screen {
  SPLASH = 'SPLASH',
  ONBOARDING = 'ONBOARDING',
  AUTH = 'AUTH',
  HOME = 'HOME',
  EXPLORE = 'EXPLORE',
  CART = 'CART',
  PAYMENT = 'PAYMENT',
  TRACKING = 'TRACKING',
  PROFILE = 'PROFILE',
  SETTINGS = 'SETTINGS',
  CAMERA = 'CAMERA'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  rating: number;
  restaurant: string;
  deliveryTime: string;
  isPopular?: boolean;
}

export interface CartItem extends Product {
  cartId: string; // Unique ID for this instance in cart (to handle same product with different options)
  quantity: number;
  notes?: string;
  selectedOptions?: string[];
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'preparing' | 'transit' | 'delivered';
  date: Date;
  driver?: {
    name: string;
    vehicle: string;
    rating: number;
  };
}

export interface User {
  name: string;
  email: string;
  avatar: string;
}

export interface AppContextType {
  user: User | null;
  login: () => void;
  logout: () => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, notes?: string, options?: string[]) => void;
  removeFromCart: (cartId: string) => void;
  updateQuantity: (cartId: string, delta: number) => void;
  clearCart: () => void;
  orders: Order[];
  activeOrder: Order | null;
  placeOrder: () => Promise<void>;
  isDark: boolean;
  toggleTheme: () => void;
  favorites: string[];
  toggleFavorite: (productId: string) => void;
}

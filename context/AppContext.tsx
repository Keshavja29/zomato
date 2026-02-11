import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, User, AppContextType } from '../types';

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [isDark, setIsDark] = useState(true);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Load from local storage simulation
  useEffect(() => {
    const savedUser = localStorage.getItem('reelbite_user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const login = () => {
    const mockUser: User = {
      name: 'Alex Chen',
      email: 'alex@reelbite.com',
      avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop'
    };
    setUser(mockUser);
    localStorage.setItem('reelbite_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('reelbite_user');
  };

  const addToCart = (product: Product, quantity: number, notes?: string, options?: string[]) => {
    const newItem: CartItem = {
      ...product,
      cartId: Math.random().toString(36).substr(2, 9),
      quantity,
      notes,
      selectedOptions: options
    };
    setCart(prev => [...prev, newItem]);
  };

  const removeFromCart = (cartId: string) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  };

  const updateQuantity = (cartId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.cartId === cartId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const placeOrder = async () => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const newOrder: Order = {
      id: `#${Math.floor(10000 + Math.random() * 90000)}`,
      items: [...cart],
      total,
      status: 'preparing',
      date: new Date(),
      driver: {
        name: 'Michael',
        vehicle: 'Yamaha NMAX • AB 445 XY',
        rating: 4.8
      }
    };
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setOrders(prev => [newOrder, ...prev]);
    setActiveOrder(newOrder);
    clearCart();
  };

  const toggleTheme = () => setIsDark(!isDark);

  const toggleFavorite = (productId: string) => {
    setFavorites(prev => 
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  return (
    <AppContext.Provider value={{
      user, login, logout,
      cart, addToCart, removeFromCart, updateQuantity, clearCart,
      orders, activeOrder, placeOrder,
      isDark, toggleTheme,
      favorites, toggleFavorite
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

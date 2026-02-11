import { Product } from './types';

export const REELS_DATA = [
  {
    id: '1',
    videoThumb: 'https://images.unsplash.com/photo-1591814252471-068b545dff62?q=80&w=1287&auto=format&fit=crop', // Ramen
    likes: '12.4k',
    comments: '485',
    product: {
      id: 'p1',
      name: 'Spicy Miso Ramen',
      price: 14.99,
      originalPrice: 18.00,
      description: 'Rich pork broth simmered for 12 hours, topped with chashu pork, seasoned egg, bamboo shoots, and green onions.',
      image: 'https://images.unsplash.com/photo-1591814252471-068b545dff62?q=80&w=1287&auto=format&fit=crop',
      rating: 4.8,
      restaurant: 'Ichiraku Ramen',
      deliveryTime: '~25 mins',
      isPopular: true
    } as Product
  },
  {
    id: '2',
    videoThumb: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1381&auto=format&fit=crop', // Pizza
    likes: '8.2k',
    comments: '210',
    product: {
      id: 'p2',
      name: 'Truffle Mushroom Pizza',
      price: 22.50,
      description: 'Wood-fired crust topped with wild mushrooms, truffle oil, mozzarella, and fresh thyme.',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1381&auto=format&fit=crop',
      rating: 4.9,
      restaurant: 'Bella Italia',
      deliveryTime: '~35 mins',
      isPopular: true
    } as Product
  },
  {
    id: '3',
    videoThumb: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1599&auto=format&fit=crop', // Burger
    likes: '45k',
    comments: '1.2k',
    product: {
      id: 'p3',
      name: 'The Ultimate Wagyu Smash',
      price: 18.99,
      description: 'Double wagyu patty, american cheese, caramelized onions, and secret sauce on brioche.',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1599&auto=format&fit=crop',
      rating: 4.7,
      restaurant: 'Burger Lab',
      deliveryTime: '~20 mins',
      isPopular: true
    } as Product
  }
];

export const EXPLORE_ITEMS = [
  { id: 'e1', name: 'Truffle Pasta', price: '18', image: 'https://images.unsplash.com/photo-1626844131082-256783844137?q=80&w=1000&auto=format&fit=crop', creator: '@PastaQueen', views: '250k' },
  { id: 'e2', name: 'Spicy Tacos', price: '11', image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?q=80&w=1000&auto=format&fit=crop', creator: '@MexiCali', views: '12k' },
  { id: 'e3', name: 'Wagyu Smash', price: '14', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop', creator: '@BurgerKing', views: '1.2M' },
  { id: 'e4', name: 'Sunset Spritz', price: '15', image: 'https://images.unsplash.com/photo-1514362545857-3bc16549766b?q=80&w=1000&auto=format&fit=crop', creator: '@BarFly', views: '45k' },
  { id: 'e5', name: 'Matcha Lava', price: '9', image: 'https://images.unsplash.com/photo-1558223654-7095b6c31168?q=80&w=1000&auto=format&fit=crop', creator: '@SweetTooth', views: '89k' },
  { id: 'e6', name: 'Salmon Poke', price: '16', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000&auto=format&fit=crop', creator: '@HealthyEats', views: '330k' },
];

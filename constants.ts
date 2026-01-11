import { MenuItem, MenuCategory } from './types';

export const CONTACT_INFO = {
  phone: '+92 311 1828222',
  address: '302 Service Rd, Bahria Town Phase III, Rawalpindi',
  hours: {
    weekdays: '11:30 AM – 12:00 AM',
    sunday: '11:30 AM – 1:00 AM'
  },
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Basti+The+Food+Street+Bahria+Town+Phase+III+Rawalpindi'
};

export const CATEGORY_IMAGES: Record<MenuCategory, string> = {
  [MenuCategory.PAKISTANI]: 'https://eatyourworld.com/wp-content/uploads/2025/03/pakistani-chicken-karahi-jpg.webp',
  [MenuCategory.BBQ]: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&q=80&w=1000',
  [MenuCategory.FAST_FOOD]: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1000',
  [MenuCategory.ASIAN]: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=1000',
  [MenuCategory.CONTINENTAL]: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&q=80&w=1000',
  [MenuCategory.DESSERTS]: 'https://images.unsplash.com/photo-1589119908995-c6837fa14848?auto=format&fit=crop&q=80&w=1000',
  [MenuCategory.RAMADAN]: 'https://www.allbahria.com/storage/products/681c549943b071746687129.jpeg',
};

export const MENU_ITEMS: MenuItem[] = [
  // Pakistani Classics
  { id: 'p1', name: 'Chicken Karahi', category: MenuCategory.PAKISTANI },
  { id: 'p2', name: 'Mutton Karahi', category: MenuCategory.PAKISTANI },
  { id: 'p3', name: 'Chicken Handi', category: MenuCategory.PAKISTANI },
  { id: 'p4', name: 'Boneless Chicken Handi', category: MenuCategory.PAKISTANI },
  { id: 'p5', name: 'Nihari (Special)', category: MenuCategory.PAKISTANI },
  { id: 'p6', name: 'Daal Makhani', category: MenuCategory.PAKISTANI },
  { id: 'p7', name: 'Palak Paneer', category: MenuCategory.PAKISTANI },
  { id: 'p8', name: 'Mixed Vegetable Curry', category: MenuCategory.PAKISTANI },

  // BBQ
  { id: 'b1', name: 'Chicken Tikka', category: MenuCategory.BBQ },
  { id: 'b2', name: 'Malai Boti', category: MenuCategory.BBQ },
  { id: 'b3', name: 'Seekh Kebab', category: MenuCategory.BBQ },
  { id: 'b4', name: 'Grilled Fish', category: MenuCategory.BBQ },
  { id: 'b5', name: 'Shinwari BBQ', category: MenuCategory.BBQ },
  { id: 'b6', name: 'Sajji (Full/Half)', category: MenuCategory.BBQ },
  { id: 'b7', name: 'Basti Special Platter', category: MenuCategory.BBQ },

  // Fast Food
  { id: 'f1', name: 'Basti Special Burger', category: MenuCategory.FAST_FOOD },
  { id: 'f2', name: 'Grilled Chicken Sandwich', category: MenuCategory.FAST_FOOD },
  { id: 'f3', name: 'Loaded Fries (Cheesy)', category: MenuCategory.FAST_FOOD },
  { id: 'f4', name: 'Specialty Pizza', category: MenuCategory.FAST_FOOD },

  // Asian
  { id: 'a1', name: 'Chicken Chow Mein', category: MenuCategory.ASIAN },
  { id: 'a2', name: 'Egg Fried Rice', category: MenuCategory.ASIAN },

  // Continental
  { id: 'c1', name: 'Alfredo Pasta', category: MenuCategory.CONTINENTAL },
  { id: 'c2', name: 'Grilled Chicken Platter', category: MenuCategory.CONTINENTAL },

  // Desserts
  { id: 'd1', name: 'Special Falooda', category: MenuCategory.DESSERTS },
  { id: 'd2', name: 'Kulfi', category: MenuCategory.DESSERTS },
  { id: 'd3', name: 'Gajar ka Halwa', category: MenuCategory.DESSERTS },
  { id: 'd4', name: 'Hot Gulab Jamun', category: MenuCategory.DESSERTS },
];

export const GALLERY_IMAGES = [
  { 
    url: 'https://www.allbahria.com/storage/products/681c549943b071746687129.jpeg', 
    title: 'Basti Main Entrance — Ambiance' 
  },
  { 
    url: 'https://mindtrip.ai/cdn-cgi/image/format=webp,w=720/https://images.mindtrip.ai/restaurants/34dd/7258/8ef1/cc0a/58b0/fc12/afef/3680', 
    title: 'Outer Setting — Outdoor Tables' 
  },
  { 
    url: 'https://mindtrip.ai/cdn-cgi/image/format=webp,w=1200/https://images.mindtrip.ai/restaurants/959f/408b/99a5/cd62/62d7/834b/6cf8/5526', 
    title: 'Night Ambience with Lights' 
  },
  { 
    url: 'https://eatyourworld.com/wp-content/uploads/2025/03/pakistani-chicken-karahi-jpg.webp', 
    title: 'Signature Chicken Karahi' 
  },
  { 
    url: 'https://karahiboys.com/blog/wp-content/uploads/sites/23/2024/09/6S8A6816.jpg', 
    title: 'Mixed Desi Plate' 
  }
];
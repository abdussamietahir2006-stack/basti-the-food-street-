
export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price?: string;
  image?: string;
  category: MenuCategory;
}

export enum MenuCategory {
  PAKISTANI = 'Pakistani Classics',
  BBQ = 'BBQ & Grilled',
  FAST_FOOD = 'Fast Food & Comfort',
  ASIAN = 'Asian & Fusion',
  CONTINENTAL = 'Continental & Grilled',
  DESSERTS = 'Desserts & Beverages',
  RAMADAN = 'Ramadan & Sehri Buffets'
}

export interface ReservationData {
  id?: string;
  name: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  buffetType: 'None' | 'Iftar' | 'Sehri' | 'Regular' | 'Event' | 'High Tea Buffet';
  specialRequests: string;
  status?: 'Pending' | 'Confirmed' | 'Cancelled';
  createdAt?: string;
}

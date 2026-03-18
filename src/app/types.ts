export interface Property {
  id: string;
  title: string;
  location: string;
  station: string;
  department: '73' | '74';
  price: number;
  priceType: 'week' | 'night' | 'sale';
  category: 'standard' | 'luxury' | 'sale';
  bedrooms: number;
  capacity: number;
  surface: number;
  images: string[];
  description: string;
  amenities: string[];
  available?: boolean;
}

export interface CartItem {
  property: Property;
  startDate?: Date;
  endDate?: Date;
  quantity?: number;
}
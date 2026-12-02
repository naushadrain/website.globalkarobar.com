

export interface IProduct {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  sold: number;
  seller: string;
}

export interface ICategory {
  id: string;
  name: string;
  isActive?: boolean;
}

// Sample Data
export const categories: ICategory[] = [
  { id: '1', name: 'Breast Pump Accessories', isActive: true },
  { id: '2', name: 'Breast Pumps' },
  { id: '3', name: 'Breastfeeding Care' },
  { id: '4', name: 'Baby Bottle Accessories' },
  { id: '5', name: 'Women Fashion Body Jewellery' },
  { id: '6', name: 'Nipple Care' },
  { id: '7', name: 'Brushes, Sponges & Wipers' },
  { id: '8', name: 'Specialty Kitchen Tools' },
  { id: '9', name: 'Water Dispenser Accessories' },
  { id: '10', name: 'Maternity Intimates' },
];

export const products: IProduct[] = [
  {
    id: 1,
    name: '30Pcs 250ML Breast milk storage bag',
    price: 384,
    image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&h=300&fit=crop',
    rating: 4.5,
    reviews: 26,
    sold: 309,
    seller: 'Sagmati Proven...'
  },
  {
    id: 2,
    name: '30Pcs 250ML Breast milk storage bag',
    price: 381,
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=300&fit=crop',
    rating: 4.8,
    reviews: 4,
    sold: 67,
    seller: 'Sagmati Proven...'
  },
  {
    id: 3,
    name: 'Desire- Electric Chargeable Breast Pump - Breast Pump For New Moth...',
    price: 2000,
    image: 'https://images.unsplash.com/photo-1505521586839-62d4a93a8fad?w=400&h=300&fit=crop',
    rating: 4.2,
    reviews: 37,
    sold: 211,
    seller: 'Sagmati Proven...'
  },
  {
    id: 4,
    name: 'Valve For Electric Breast Pump - Wear and tear part of Breast pump',
    price: 200,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
    rating: 4.6,
    reviews: 15,
    sold: 65,
    seller: 'Sagmati Proven...'
  },
  {
    id: 5,
    name: 'Manual Breast Pump With Bottle',
    price: 450,
    originalPrice: 600,
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&h=300&fit=crop',
    rating: 4.4,
    reviews: 89,
    sold: 432,
    seller: 'Sagmati Proven...'
  },
  {
    id: 6,
    name: 'Silicone Breast Pump Cushion Insert',
    price: 150,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop',
    rating: 4.7,
    reviews: 52,
    sold: 198,
    seller: 'Sagmati Proven...'
  },
];
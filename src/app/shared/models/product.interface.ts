export interface Product {
  id: number;
  name: string;
  slug?: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  rating: number;
  reviewCount: number;
  category: string;
  inStock: boolean;
  isNew?: boolean;
}
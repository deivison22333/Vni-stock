
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  items: string[];
  status: 'available' | 'sold_out';
  imageUrl: string;
  rating: number;
  reviewsCount: number;
}

export type ViewState = 'store' | 'product-detail' | 'admin-login' | 'admin-dashboard';

export interface AuthState {
  isLoggedIn: boolean;
}

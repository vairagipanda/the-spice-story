export interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  isAvailable: boolean;
  isFeatured: boolean;
  isVeg: boolean;
  tags?: string[];
}

export interface DiscountCode {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderAmount: number;
  isActive: boolean;
  expiryDate?: string;
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  displayOrder: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface AdminSession {
  isLoggedIn: boolean;
  token?: string;
}

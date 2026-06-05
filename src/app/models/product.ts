export interface Product {
  id: number;
  name: string;
  description: string;
  details: string[];
  price: number;
  category: string;
  image: string;
  rating: number;
  reviewsCount: number;
  stock: number;
  featured: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderDetails {
  fullName: string;
  email: string;
  deliveryCommune: string;
  deliveryAddress: string;
  paymentMethod: 'om' | 'momo' | 'delivery';
  phoneNumber: string; // Used for Orange Money or MTN MoMo
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  variants?: ProductVariant[];
}

export interface ProductVariant {
  id: string;
  color: string;
  storage: string;
  price: number;
  image: string;
}

export interface CartItem {
  product: Product;
  variant?: ProductVariant;
  quantity: number;
}

export interface OrderForm {
  fullName: string;
  phone: string;
  wilaya: string;
  commune: string;
  paymentType: 'cash' | 'online';
  onlinePaymentMethod?: 'baridimob' | 'visa' | 'redot-pay';
}

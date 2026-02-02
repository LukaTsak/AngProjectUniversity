import { Product } from './product';

export interface CartItem {
  quantity: number;
  price: number;
  product: Product;
}

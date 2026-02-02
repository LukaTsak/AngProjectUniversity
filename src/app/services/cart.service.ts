import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, map, tap } from 'rxjs';
import { CartItem } from '../models/cart-item';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private baseUrl = 'https://restaurant.stepprojects.ge';
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  private cartCountSubject = new BehaviorSubject<number>(0);

  cartItems$ = this.cartItemsSubject.asObservable();
  cartCount$ = this.cartCountSubject.asObservable();

  constructor(private http: HttpClient) {}

  loadCart() {
    return this.http
      .get<CartItem[]>(`${this.baseUrl}/api/Baskets/GetAll`)
      .pipe(
        map((items) => this.normalize(items)),
        tap((items) => this.updateState(items))
      );
  }

  addToCart(product: Product) {
    const payload = {
      quantity: 1,
      price: product.price,
      productId: product.id
    };
    return this.http
      .post(`${this.baseUrl}/api/Baskets/AddToBasket`, payload)
      .pipe(tap(() => this.refresh()));
  }

  removeFromCart(productId: number) {
    return this.http
      .delete(`${this.baseUrl}/api/Baskets/DeleteProduct/${productId}`)
      .pipe(tap(() => this.refresh()));
  }

  updateQuantity(productId: number, quantity: number, price: number) {
    const payload = { productId, quantity, price };
    return this.http
      .put(`${this.baseUrl}/api/Baskets/UpdateBasket`, payload)
      .pipe(tap(() => this.refresh()));
  }

  refresh() {
    this.loadCart().subscribe();
  }

  private normalize(items: CartItem[]) {
    const mapItems = new Map<number, CartItem>();
    for (const item of items) {
      const id = item.product?.id ?? 0;
      if (!id) {
        continue;
      }
      const existing = mapItems.get(id);
      if (existing) {
        existing.quantity += item.quantity;
      } else {
        mapItems.set(id, { ...item });
      }
    }
    return Array.from(mapItems.values());
  }

  private updateState(items: CartItem[]) {
    this.cartItemsSubject.next(items);
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    this.cartCountSubject.next(count);
  }
}

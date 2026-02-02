import { Component, OnInit, computed, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { CartItemComponent } from '../../components/cart-item/cart-item.component';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [NgFor, NgIf, CartItemComponent],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.scss'
})
export class CartPageComponent implements OnInit {
  private cartService = inject(CartService);

  items = toSignal(this.cartService.cartItems$, { initialValue: [] });
  total = computed(() =>
    this.items().reduce((sum, item) => sum + item.price * item.quantity, 0)
  );

  ngOnInit() {
    this.cartService.loadCart().subscribe();
  }

  removeItem(productId: number) {
    this.cartService.removeFromCart(productId).subscribe();
  }

  updateItem(update: { productId: number; quantity: number; price: number }) {
    this.cartService
      .updateQuantity(update.productId, update.quantity, update.price)
      .subscribe();
  }
}

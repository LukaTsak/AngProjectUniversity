import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CartItem } from '../../models/cart-item';

@Component({
  selector: 'app-cart-item',
  standalone: true,
  templateUrl: './cart-item.component.html',
  styleUrl: './cart-item.component.scss'
})
export class CartItemComponent {
  @Input() item!: CartItem;
  @Output() remove = new EventEmitter<number>();
  @Output() update = new EventEmitter<{ productId: number; quantity: number; price: number }>();

  removeItem() {
    this.remove.emit(this.item.product.id);
  }

  increase() {
    this.update.emit({
      productId: this.item.product.id,
      quantity: this.item.quantity + 1,
      price: this.item.price
    });
  }

  decrease() {
    const next = this.item.quantity - 1;
    if (next <= 0) {
      this.removeItem();
      return;
    }
    this.update.emit({
      productId: this.item.product.id,
      quantity: next,
      price: this.item.price
    });
  }
}

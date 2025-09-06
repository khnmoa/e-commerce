import { ICartItems } from './../../core/models/cart-item.model';
import { CartService } from './../../core/services/cart';

import { Component, OnInit } from '@angular/core';


@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})

export class CartComponent implements OnInit {
  cartItems: ICartItems[] = [];
  totalPrice: number = 0;

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.cartItems = this.cartService.getCart();
    this.calculateTotal();
  }

  calculateTotal() {
    this.totalPrice = this.cartItems
      .reduce((sum, item) => sum + ((item.price ?? 0) * item.quantity), 0);
  }

  removeItem(item: ICartItems) {
    this.cartService.removeFromCart(item);
    this.cartItems = this.cartService.getCart();
    this.calculateTotal();
  }
}

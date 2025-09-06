import { CartItemComponent } from './../cart-item/cart-item';
import { IProduct } from './../../../core/models/product.model';

import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CartService } from '../../../core/services/cart';



@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, CartItemComponent],
  templateUrl: './cart-page.html',
  styleUrls: ['./cart-page.css']
})
export class CartPageComponent implements OnInit {
  cartItems: { product: IProduct; quantity: number }[] = [];

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartItems = this.cartService.getItems();
  }

  removeItem(productId: string) {
    this.cartItems = this.cartItems.filter(i => i.product._id !== productId);
    this.cartService.updateCart(this.cartItems);
  }

  increaseQuantity(productId: string) {
    const item = this.cartItems.find(i => i.product._id === productId);
    if (item) {
      item.quantity++;
      this.cartService.updateCart(this.cartItems);
    }
  }

  decreaseQuantity(productId: string) {
    const item = this.cartItems.find(i => i.product._id === productId);
    if (item && item.quantity > 1) {
      item.quantity--;
      this.cartService.updateCart(this.cartItems);
    }
  }

  getTotalPrice() {
    return this.cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
  }
}

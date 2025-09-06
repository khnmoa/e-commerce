import { ICartItems } from './../models/cart-item.model';
import { Injectable } from '@angular/core';
import { IProduct } from '../models/product.model';
import { CartAreaService } from './cart-area';


@Injectable({ providedIn: 'root' })
export class CartService {
  getItemsInCart() {
    throw new Error('Method not implemented.');
  }
  updateCart(cartItems: { product: IProduct; quantity: number; }[]) {
    throw new Error('Method not implemented.');
  }
  checkout(cartItems: { product: IProduct; quantity: number; }[]) {
    throw new Error('Method not implemented.');
  }
  updateItem(_id: string, quantity: number) {
    throw new Error('Method not implemented.');
  }
  getCartItems: any;
  getCart(): ICartItems[] {
    throw new Error('Method not implemented.');
  }
  removeFromCart: any;
  constructor(private api: CartAreaService) {}

  private items: { product: IProduct; quantity: number }[] = [];

  addToCart(product: IProduct, quantity: number) {
    this.addItem(product, quantity);

    const cartData = { id: product._id, quantity };
    this.api.createCart(cartData).subscribe({
      next: (data: any) => console.log(" Saved to backend:", data),
      error: (err: any) => console.error(" Error saving:", err)
    });
  }

  private addItem(product: IProduct, quantity: number) {
    const existing = this.items.find((i) => i.product._id === product._id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({ product, quantity });
    }
    console.log('🛒 Local Cart:', this.items);
  }

  getItems() {
    return this.items;
  }

  clearCart() {
    this.items = [];
  }
}

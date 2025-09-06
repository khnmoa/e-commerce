
import { Component, Input, Output, EventEmitter } from '@angular/core';



import { IProduct } from '../../../core/models/product.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart-item',

  imports: [CommonModule],
  templateUrl: './cart-item.html',
  styleUrls: ['./cart-item.css']
})
export class CartItemComponent {
  @Input() product!: IProduct;
  @Input() quantity: number = 1;

  @Output() remove = new EventEmitter<string>();
  @Output() increase = new EventEmitter<string>();
  @Output() decrease = new EventEmitter<string>();

  removeItem() {
    this.remove.emit(this.product._id);
  }

  increaseQty() {
    this.increase.emit(this.product._id);
  }

  decreaseQty() {
    this.decrease.emit(this.product._id);
  }
}

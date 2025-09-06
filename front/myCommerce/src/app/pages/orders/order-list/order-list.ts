import { Component, OnInit } from '@angular/core';
import { IOrderRes, IOrderItemsResponse } from '../../../core/models/order.model';
import { OrderService } from '../../../core/services/order';
import { IProduct } from '../../../core/models/product.model';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ICartRes } from '../../../core/models/cart-item.model';
import { User } from '../../../core/services/user';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './order-list.html',
  styleUrls: ['./order-list.css']
})
export class Order implements OnInit {
  orderItem: IOrderItemsResponse[] | null = null;
  errorMessage: string | null = null;
  orderId: string | null = null;
  shippingAdress: string = '';
  successMessage: string | null = null;

  constructor(private _orderS: OrderService, private _route: ActivatedRoute, private _userS: User) { }

  ngOnInit(): void {
    this.orderId = this._route.snapshot.paramMap.get('id');
    console.log('OrderID: ', this.orderId);

    this._userS.getUser().subscribe({
      next: (res: any) => { // Specify the correct type
        console.log('res:', res);
        this.shippingAdress = res.data.shippingAddress;
        console.log(this.shippingAdress);
      },
      error: (err: any) => { // Specify the correct type
        console.log(err);
      }
    });

    this._orderS.getCartItems().subscribe({
      next: (res: ICartRes) => {
        this.orderItem = res.data.items;
        console.log('Order Items: ', this.orderItem);
      },
      error: (err: any) => {
        this.errorMessage = err.message || 'Failed to load products into the order.';
        console.log('Error fetching items: ', err);
      }
    });
  }

  placeOrder() {
    this._orderS.placeOrder(this.shippingAdress).subscribe({
      next: (res: IOrderRes) => {
        console.log('Order placed successfully: ', res);
        this.successMessage = 'Order placed successfully!';
        this.errorMessage = null;
      },
      error: (err: any) => {
        console.log('Error placing order: ', err);
        this.errorMessage = 'Failed to place order. Please try again.';
        this.successMessage = null;
      }
    });
  }

  get totalQuantity(): number {
    return this.orderItem?.reduce((acc, item) => acc + item.quantity, 0) || 0;
  }

  get totalPrice(): number {
    return this.orderItem?.reduce((acc, item) => acc + (item.price * item.quantity), 0) || 0;
  }
}

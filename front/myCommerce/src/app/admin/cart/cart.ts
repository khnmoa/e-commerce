
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../core/services/cart';
import { ICartItemResponse, ICartItems, ICartRes } from '../../core/models/cart-item.model';
import { CommonModule } from '@angular/common';
import { IProduct } from '../../core/models/product.model';

@Component({
  selector: 'app-cart',
  imports: [ CommonModule, ],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }
}

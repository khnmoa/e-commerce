import { CartItemComponent } from './../cart/cart-item/cart-item';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../core/services/product';
import { CartService } from '../../core/services/cart';
@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.html',
  styleUrls: ['./product-details.css'],

  imports: [CommonModule, RouterModule],
})
export class RelatedProdsComponent implements OnInit {
  productList: any[] = [];
  loading: boolean = false;

  constructor(private serv: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  private loadProducts() {
    this.loading = true;
    this.serv.list({ limit: 4, dir: 'desc' }).subscribe({
      next: (res: { data: { products: any[] } }) => {
        console.log('Products:', res);
        this.productList = res.data?.products || [];
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading products:', err);
        this.loading = false;
      },
    });
  }
  
}

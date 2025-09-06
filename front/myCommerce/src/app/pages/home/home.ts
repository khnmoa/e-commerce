import { Component, OnInit } from '@angular/core';
import { CommonModule, NgForOf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BannerComponent } from './banner/banner';
import { SeveralProductsComponent } from './several-products/several-products';
import { ProductService } from '../../core/services/product';
import { IProduct } from '../../core/models/product.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, NgForOf, RouterLink, BannerComponent, SeveralProductsComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {
  products: IProduct[] = [];
  loading = false;
  // دمج shopCards داخل الـ component

  shopCards = [
    { icon: "fa-truck", header: "Fast Delivery" },
    { icon: "fa-ship", header: "Free Shipping" },
    { icon: "fa-ranking-star", header: "Best Quality" }
  ];

  constructor(private productsApi: ProductService) {}

  ngOnInit(): void {
    this.loading = true;
    this.productsApi.list({ limit: 8, sort: 'name', dir: 'asc' }).subscribe({
      next: res => {
        this.products = res.data.products;
        this.loading = false;
      },
      error: _ => {
        this.loading = false;
      }
    });
  }
}

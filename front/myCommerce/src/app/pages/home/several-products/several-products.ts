
// 
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../../core/services/product';

@Component({
  selector: 'app-several-products',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './several-products.html',
  styleUrls: ['./several-products.css']
})
export class SeveralProductsComponent implements OnInit {
  productList: any[] = [];
  loading = false;
product: any;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  
    private loadProducts() {
 
    this.loading = true;
    this.productService.list({ limit: 4, dir: 'desc' }).subscribe({
      next: res => {
        console.log('Products:', res);
        // هنا ناخد البيانات من data.products
        this.productList = res.data?.products || [];
        this.loading = false;
      },
      error: err => {
        console.error('Failed to load products', err);
        this.loading = false;
      }
    });
  }
}

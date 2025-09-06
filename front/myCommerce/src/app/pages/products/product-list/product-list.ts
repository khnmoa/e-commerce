import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../../core/services/product';
import { CategoryService } from '../../../core/services/category';
import { IProduct } from '../../../core/models/product.model';
import { ICategory } from '../../../core/models/category.model';
import { SeveralProductsComponent } from "../../home/several-products/several-products";

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, SeveralProductsComponent],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductsListComponent implements OnInit {



  products: IProduct[] = [];
  loading = false;

  q = '';
  categoryId = '';
  sort: 'price' | 'name' = 'name';
  dir: 'asc' | 'desc' = 'asc';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.loading = true;
    this.productService.list({
      q: this.q || undefined,
      categoryId: this.categoryId || undefined,
      sort: this.sort,
      dir: this.dir,
      limit: 6
    }).subscribe({
      next: res => {
        this.products = res.data?.products || [];
        this.loading = false;
      },
      error: err => {
        console.error('Failed to load products', err);
        this.loading = false;
      }
    });
  }

  trackById(index: number, item: IProduct) {
    return item._id;
  }
}

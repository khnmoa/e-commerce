import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProductService } from '../../core/services/product';
import { IProduct } from '../../core/models/product.model';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductComponent implements OnInit {
  product: IProduct | null = null;
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    const productId = this.route.snapshot.paramMap.get('id');
    if (productId) {
      this.loadProduct(productId);
    }
  }

  private loadProduct(id: string) {
    this.loading = true;
    this.error = '';

    this.productService.byId(id).subscribe({
      next: res => {
        this.product = res.data.product;
        this.loading = false;
      },
      error: err => {
        console.error('Error loading product', err);
        this.error = 'Failed to load product.';
        this.loading = false;
      }
    });
  }
}

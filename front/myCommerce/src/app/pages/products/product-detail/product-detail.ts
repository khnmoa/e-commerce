

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../core/services/product';
import { IProduct } from '../../../core/models/product.model';
import { RelatedProdsComponent } from '../../product-details-related/product-details';
import { AuthService } from '../../../core/services/auth';
import { CartService } from '../../../core/services/cart';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RelatedProdsComponent],
  templateUrl: './product-detail.html',
  styleUrls: ['./product-detail.css']
})
export class ProductDetailComponent implements OnInit {
  product: IProduct | null = null;
  loading = false;
  error = '';
  quantity = 1;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProduct(id);
    }
  }

  private loadProduct(id: string) {
    this.loading = true;
    this.productService.byId(id).subscribe({
      next: res => {
        this.product = res.data?.product ?? res;
        this.loading = false;
      },
      error: err => {
        console.error('Error loading product', err);
        this.error = 'Failed to load product.';
        this.loading = false;
      }
    });
  }

  addToCart() {
    if (!this.authService.isLoggedin()) {
      alert('You must login first!');
      this.router.navigate(['/login']);
      return;
    }


    if (this.product) {
      this.cartService.addToCart(this.product, this.quantity);
      this.router.navigate(['/cart']);
    }
  }
}

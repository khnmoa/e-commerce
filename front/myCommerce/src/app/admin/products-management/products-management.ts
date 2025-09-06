import { IProductRes } from './../../core/models/productAdmin';
import { CategoryService } from './../../core/services/category';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product';
import { IProduct } from '../../core/models/product.model';
import { environment } from '../../../environments/environment';
import { CommonModule } from '@angular/common';
import { ICategory } from '../../core/models/category.model';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-products-management',
  imports: [RouterLink, CommonModule],
  templateUrl: './products-management.html',
  styleUrls: ['./products-management.css'] 
})
export class ProductsManagement implements OnInit {
  productRoute: string | null = '';
  products: IProductRes[] | null = null;
  staticUrl = environment.uploadsURL;
  categories: ICategory[] = [];
  selectedFile: File | null = null;

  reactiveForm: FormGroup = new FormGroup({
    name: new FormControl(''),
    description: new FormControl(''),
    isActive: new FormControl(true),
    price: new FormControl(0),
    category: new FormControl(''),
    image: new FormControl(''),
    stock: new FormControl(0)
  });

  constructor(
    private _productsS: ProductService,
    private _route: ActivatedRoute,
    private _categoriesS: CategoryService,
    private router: Router,
    private _Activeroute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.productRoute = this._Activeroute.snapshot.paramMap.get('route');


    if (this.productRoute) {
      this._productsS.getProductByRoute(this.productRoute).subscribe({
        next: (productRes: IProductRes) => {
          console.log('Product by route:', productRes);
          this.populateForm(productRes);
        },
        error: (err: any) => console.error('Error fetching product:', err)
      });
    }

    
    this.loadProducts();
  }

  loadProducts(): void {
    this._productsS.getProducts().subscribe({
      next: (res: { msg: string; data: IProductRes[] }) => {
        console.log('API Response:', res);
        this.products = res.data;
      },
      error: (err: any) => {
        console.error('Error fetching products:', err);
        this.products = [];
      }
    });
  }

  goToEditProduct(route: string): void {
    this.router.navigate(['/editProduct', route]);
  }

  deleteProduct(route: string, isDeleted: boolean): void {
    this._productsS.deleteProduct(route, isDeleted).subscribe({
      next: (res: any) => {
        console.log('Product deleted:', res);
        if (this.products) {
          const product = this.products.find(p => p.route === route);
          if (product) product.isDeleted = isDeleted;
        }
      },
      error: (err: any) => console.error(err)
    });
  }

  restoreProduct(route: string, isDeleted: boolean): void {
    this._productsS.restoreProduct(route).subscribe({
      next: (res: any) => {
        console.log('Product restored:', res);
        if (this.products) {
          const product = this.products.find(p => p.route === route);
          if (product) product.isDeleted = isDeleted;
        }
      },
      error: (err: any) => console.error(err)
    });
  }

  populateForm(product: IProductRes): void {
    this.reactiveForm.patchValue({
      name: product.name,
      description: product.description,
      isActive: product.isActive,
      price: product.price,
      category: product.category,
      image: product.image,
      stock: product.stock
    });
  }

  onSubmit(): void {
    if (this.productRoute && this.reactiveForm.valid) {
      const formData = new FormData();

      Object.keys(this.reactiveForm.value).forEach(key => {
        const value = this.reactiveForm.value[key];
        if (value !== null && value !== undefined) {
          if (Array.isArray(value)) {
            value.forEach(v => formData.append(key, v));
          } else {
            formData.append(key, value);
          }
        }
      });

      if (this.selectedFile) {
        formData.append('image', this.selectedFile);
      }

      this._productsS.updateProduct(this.productRoute, formData).subscribe({
        next: (res: any) => {
          console.log('Product updated successfully:', res);
          this.router.navigate(['/products']);
        },
        error: (error: any) => console.error('Error updating product:', error)
      });
    } else {
      console.error('Product route is not set or form is invalid');
    }
  }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      console.log('Selected file:', this.selectedFile);
    }
  }
}

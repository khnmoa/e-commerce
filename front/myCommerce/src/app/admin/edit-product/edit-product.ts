import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CategoryService } from '../../core/services/category';
import { ICategory } from '../../core/models/category.model';
import { ProductService } from '../../core/services/product';
import { ActivatedRoute, Router } from '@angular/router';
import { IProduct } from '../../core/models/product.model';
import { IUpdateProduct } from '../../core/models/productAdmin';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-product',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './edit-product.html',
  styleUrl: './edit-product.css'
})
export class EditProduct implements OnInit {
  constructor(
    private _updateS: ProductService,
    private _categoriesS: CategoryService,
    private _route: ActivatedRoute,
    private router: Router
  ) { }
  
  routeParam: string = '';
   categories: ICategory[] = [];

  productRoute:string | null = ''
  productData: IProduct | null = null;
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

  ngOnInit(): void {
    this._route.paramMap.subscribe(params => {
        this.productRoute = params.get('route');
        console.log('product slug (route): ', this.productRoute)
      this.loadProductData();
    });

    this._categoriesS.getAllCategories().subscribe({
      next: (res) => {
        this.categories = res.data;
      },
      error: (err) => {
        console.error('Failed to load categories', err);
      }
    });
  }

  loadProductData() {
    if (this.productRoute) {
      this._updateS.getProductByRoute(this.productRoute).subscribe({
        next: (productRes: any) => {
          this.productData = productRes.data;
          this.populateForm(productRes.data);
        },
        error: (err) => console.error('Error fetching product', err)
      });
    }
  }

  populateForm(product: IProduct) {
    this.reactiveForm.patchValue({
      name: product.name,
      description: product.description,
      isActive: product.isActive,
      price: product.price,
      category: product.categoryId,
      image: product.images,
      stock: product.stock
    });
  }

  onSubmit() {
    if (this.productRoute && this.reactiveForm.valid) {
      const formData = new FormData();

      Object.keys(this.reactiveForm.value).forEach(key => {
        if (this.reactiveForm.value[key] !== null && this.reactiveForm.value[key] !== undefined) {
          formData.append(key, this.reactiveForm.value[key]);
        }
      });
      if (this.selectedFile) {
        formData.append('image', this.selectedFile);
      }

      this._updateS.updateProduct(this.productRoute, formData).subscribe({
        next: (response) => {
          console.log('Product updated successfully:', response);
          this.router.navigate(['/products']);
        },
        error: (error) => {
          console.error('Error updating product:', error);
        }
      });
    } else {
      console.error('Product route is not set or form is invalid');
    }
  }

  selectCategory(event: Event) {
    const selectedId = (event.target as HTMLSelectElement).value;
    const selected = this.categories.find(p => p._id === selectedId);
    if (!selected) return;
    this.reactiveForm.patchValue({ category: selected._id });
  }

  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      console.log('Selected file:', this.selectedFile);
    }
  }
}
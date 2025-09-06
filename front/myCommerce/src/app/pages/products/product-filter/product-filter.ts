import { CommonModule } from '@angular/common';
import { Component, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-filter',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-filter.html',
  styleUrl: './product-filter.css'
})
export class ProductFilter {
filterForm: FormGroup;


  @Output() filtersChanged = new EventEmitter<any>();

  constructor(private fb: FormBuilder) {
    this.filterForm = this.fb.group({
      search: [''],
      category: [''],
      priceMin: [''],
      priceMax: ['']
    });
  }

  applyFilters() {
    this.filtersChanged.emit(this.filterForm.value);
  }

}
function Output(): (target: ProductFilter, propertyKey: "filtersChanged") => void {
  throw new Error('Function not implemented.');
}


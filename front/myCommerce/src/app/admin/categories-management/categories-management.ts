import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CategoryService } from '../../core/services/category';
import { ICategory } from '../../core/models/category.model';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './categories-management.html',
  styleUrls: ['./categories-management.css']
})
export class CategoriesManagement implements OnInit {
  categories: ICategory[] | null = null;

  constructor(
    private categoryService: CategoryService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  private loadCategories(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (res) => {
        this.categories = res.data;
        console.log(this.categories?.at(0)?.subcategories);
      },
      error: (err) => {
        console.error('Failed to load categories: ', err);
      }
    });
  }

  deleteCategory(route: string, isDeleted: boolean): void {
    this.categoryService.deleteCategory(route, isDeleted).subscribe({
      next: () => {
        this.updateCategoryStatus(route, isDeleted);
      },
      error: (err) => {
        console.error('Error deleting category: ', err);
      }
    });
  }

  restoreCategory(route: string): void {
    this.categoryService.restoreCategory(route).subscribe({
      next: () => {
        this.updateCategoryStatus(route, false); 
      },
      error: (err) => {
        console.error('Error restoring category: ', err);
      }
    });
  }

  private updateCategoryStatus(route: string, isDeleted: boolean): void {
    if (this.categories) {
      const updateIsDeleted = (cats: ICategory[]) => {
        for (let cat of cats) {
          if (cat.route === route) {
            cat.isDeleted = isDeleted;
          }
          if (cat.subcategories && cat.subcategories.length > 0) {
            updateIsDeleted(cat.subcategories);
          }
        }
      };
      updateIsDeleted(this.categories);
    }
  }
}

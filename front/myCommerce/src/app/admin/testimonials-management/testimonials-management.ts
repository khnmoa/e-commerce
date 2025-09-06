import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { TestimoinalsService } from './../../core/services/testimonial';
import { ITestimonial } from '../../core/models/testimonial.model';

@Component({
  selector: 'app-testimonials-management',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials-management.html',
  styleUrls: ['./testimonials-management.css']
})
export class TestimonialsManagement implements OnInit {
  testiminals: ITestimonial[] = [];
  id: string | null = '';

  constructor(
    private _testS: TestimoinalsService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.id = params.get('id');
      console.log('testimonials id: ', this.id);
    });
    this.getAllTestimoinals();
  }


  getAllTestimoinals() {
    this._testS.getAllTestimoinals().subscribe({
      next: res => {
        console.log('testimonials list: ', res);
        this.testiminals = res.data;
      },
      error: err => {
        console.error('Error fetching testimonials: ', err);
      }
    });
  }


  deletedTestimoinals(id: string) {
    if (id) {
      this._testS.deleteTestimoinal(id).subscribe({
        next: res => {
          const index = this.testiminals.findIndex(t => t._id === id);
          if (index !== -1) {
            this.testiminals[index].isDeleted = true; 
          }
          console.log('testimonial is deleted: ', res);
        },
        error: err => {
          console.error('Error deleting testimonial: ', err);
        }
      });
    }
  }
}

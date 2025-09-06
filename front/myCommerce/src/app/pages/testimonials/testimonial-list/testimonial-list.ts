import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ITestimonial } from '../../../core/models/testimonial.model';
import { TestimoinalsService } from '../../../core/services/testimonial';

@Component({
  selector: 'app-testimonial-list',
  imports: [CommonModule, TitleCasePipe, ReactiveFormsModule, RouterLink],
  templateUrl: './testimonial-list.html',
  styleUrls: ['./testimonial-list.css']
})
export class TestimonialsListComponent implements OnInit {
  testimonials: ITestimonial[] = [];
  id: string | null = '';

  reactiveForm = new FormGroup({
    message: new FormControl(''),
    rating: new FormControl('')
  });

  constructor(private _testS: TestimoinalsService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.id = params.get('id');
      console.log('testimonial id: ', this.id);
    });
    this.getAllTestimonials();
  }

  getAllTestimonials() {
    this._testS.getAllTestimoinals().subscribe({
      next: res => {
        console.log('testimonials list: ', res);
        this.testimonials = res.data;
      }
    });
  }

  addNewTestimonial() {
    this._testS.addTestimoinal(this.reactiveForm.value as ITestimonial).subscribe({
      next: res => {
        console.log('Testimonial added', res);
        this.reactiveForm.reset();
        this.getAllTestimonials();
      }
    });
  }
}

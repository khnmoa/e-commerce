import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TestimoinalsService } from '../../../core/services/testimonial';

@Component({
  selector: 'app-testimonial-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './testimonial-form.html',
  styleUrls: ['./testimonial-form.css']
})
export class TestimonialForm {
 constructor(private _testS: TestimoinalsService) {}

  reactiveForm = new FormGroup({
    message: new FormControl<string>('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(500)] }),
    rating: new FormControl<number | null>(null, { validators: [Validators.required] })
  });

  starOptions = [
    { label: '1', value: 1 },
    { label: '2', value: 2 },
    { label: '3', value: 3 },
    { label: '4stars', value: 4 },
    { label: '5stars', value: 5 }
  ];

  onSubmit() {
    if (this.reactiveForm.valid) {
      console.log('About to send:', this.reactiveForm.value);

      this._testS.addTestimoinal(this.reactiveForm.value as any).subscribe({
        next: res => {
          console.log('Testimonial added:', res);
          this.reactiveForm.reset();
        },
        error: err => {
          console.error('Failed to add testimonial:', err);
        }
      });
    } else {
      console.warn('Form is invalid!');
    }
  }

}

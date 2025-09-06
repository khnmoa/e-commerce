import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../../core/services/order';

@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './checkout-page.html',
  styleUrls: ['./checkout-page.css']
})
export class CheckoutPageComponent {
  loading = false;
  doneMsg = '';

  form = new FormGroup({
    address: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] })
  });

  constructor(private ordersApi: OrderService) {}

  submit() {
    if (this.form.invalid) return;

    this.loading = true;
    this.doneMsg = '';

    this.ordersApi.checkout(this.form.getRawValue()).subscribe({
      next: _ => {
        this.loading = false;
        this.doneMsg = 'Order placed successfully!';
      },
      error: _ => {
        this.loading = false;
        this.doneMsg = 'Checkout failed';
      }
    });
  }
}

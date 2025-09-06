import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  loading = false;
  errorMsg = '';
  success = false;

  form = new FormGroup({
    name: new FormControl<string>('', { 
      nonNullable: true, 
      validators: [Validators.required, Validators.minLength(3)] 
    }),
    email: new FormControl<string>('', { 
      nonNullable: true, 
      validators: [Validators.required, Validators.email] 
    }),
    password: new FormControl<string>('', { 
      nonNullable: true, 
      validators: [Validators.required, Validators.minLength(6)] 
    }),
    phone: new FormControl<string>(''),
    address: new FormControl<string>(''),
    avatar: new FormControl<string>(''),
    age: new FormControl<number | null>(null, { 
      validators: [Validators.min(10), Validators.max(120)] 
    }),
    // gender: new FormControl<'MALE' | 'FEMALE' | null>(null, { 
    //   validators: [Validators.required] 
    // })
  });

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    if (this.form.invalid) return;

    this.loading = true;
    this.errorMsg = '';
    this.success = false;

    const raw = this.form.getRawValue();
    const dto = {
      name: raw.name,
      email: raw.email,
      password: raw.password,
      phone: raw.phone || undefined,
      address: raw.address || undefined,
      avatar: raw.avatar || undefined,
      age: raw.age ?? undefined,
     
    };

    // this.auth.register(dto).subscribe({
    //   next: (res: any) => {  
    //     this.loading = false;
    //     this.success = true;
       
    //     setTimeout(() => this.router.navigateByUrl('/'), 2000);
    //   },
    //   error: (err: any) => {
    //     this.loading = false;
    //     this.errorMsg = err?.error?.message || 'Registration failed';
    //   }
    // });
  }

  closeForm() {
    this.router.navigateByUrl('/');
  }

  everyWhere(event: Event) {
    event.stopPropagation();
  }
}

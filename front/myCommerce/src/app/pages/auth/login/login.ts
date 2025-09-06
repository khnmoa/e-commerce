import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { IUser } from '../../../core/models/user.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  loading = false;
  errorMsg = '';
  successMsg = ''; 

  form = new FormGroup({
    email: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email]
    }),
    password: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(6)]
    }),
  });

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    if (this.form.invalid) return;

    this.loading = true;
    this.errorMsg = '';
    this.successMsg = '';
    const dto = this.form.getRawValue();

    this.auth.login(dto).subscribe({
      next: (res) => {
        this.loading = false;

        // حفظ بيانات المستخدم والتوكن
        // عرض رسالة نجاح
        this.successMsg = 'now you asign';

        // بعد 2 ثانية الانتقال للصفحة الرئيسية
        setTimeout(() => {
          this.router.navigateByUrl('/');
        }, 2000);
      },
      error: (err: any) => {
        this.loading = false;
        this.errorMsg = err?.error?.message || 'Login failed';
      }
    });
  }

  closeForm() {
    this.router.navigateByUrl('/');
  }
}

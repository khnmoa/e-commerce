import { Component } from '@angular/core';
import { CommonModule, NgIf, AsyncPipe } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { IUser } from '../../../core/models/user.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class HeaderComponent {
[x: string]: any;
  dropdownOpen = false;
  user!: IUser | null;
searchQuery: any;

  constructor(private auth: AuthService, private router: Router) {
    // الحصول على بيانات المستخدم كملاحظة Observable
  }

ngOnInit(){
  this.auth.isAuth$.subscribe(res=>this.user=res)
}

  // دالة لتحديد صورة المستخدم حسب الجنس أو صورة افتراضية
  getAvatar(user: IUser | null | undefined): string {
    if (!user) return 'assets/images/default-avatar.png';
    // مثال لو تحبي تفرقي بين الذكر والأنثى:
    // return user.gender === 'MALE' ? 'assets/images/avatar-man.png' : 'assets/images/avatar-woman.png';
    return 'assets/images/default-avatar.png';
  }

  // فتح/إغلاق القائمة المنسدلة
  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  // تسجيل الخروج
  logout() {
    this.auth.logout();               // مسح التوكن وبيانات المستخدم
    this.dropdownOpen = false;        // إغلاق القائمة
    this.router.navigateByUrl('/');   // إعادة التوجيه للصفحة الرئيسية
  }
}

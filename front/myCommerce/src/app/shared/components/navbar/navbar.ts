// import { Component, OnInit } from '@angular/core';
// import { CommonModule, NgIf, AsyncPipe } from '@angular/common';
// import {  RouterLinkActive, Router, RouterLink } from '@angular/router';
// import { AuthService } from '../../../core/services/auth';
// import { IUser } from '../../../core/models/user.model';
// import { Observable } from 'rxjs';

// @Component({
//   selector: 'app-navbar',
//   standalone: true,
//   imports: [CommonModule, RouterLinkActive,RouterLink],
//   templateUrl: './navbar.html',
//   styleUrls: ['./navbar.css']
// })
// export class NavbarComponent implements OnInit {

//   user!: IUser | null; 
//   constructor(private auth: AuthService, private router: Router) {
 
    
//   }

//   ngOnInit(): void {

//   this.auth.isAuth$.subscribe(res=>this.user=res)
//   }

//   logout() {
//     this.auth.logout();
//     this.router.navigateByUrl('/');
//   }
// }


import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { IUser } from '../../../core/models/user.model';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent implements OnInit {

  user: IUser | null = null;
  dropdownOpen = false; // لإظهار وإخفاء الـ dropdown

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    // الاشتراك في حالة تسجيل الدخول
    this.auth.isAuth$.subscribe(res => {
      this.user = res;
    });
  }

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  logout() {
    this.auth.logout();
    this.dropdownOpen = false;
    this.router.navigateByUrl('/');
  }
}

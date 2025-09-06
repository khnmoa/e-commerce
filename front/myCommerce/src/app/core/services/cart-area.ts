import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartAreaService {
  private apiUrl = 'http://localhost:3000/cart'; // عدليها حسب الـ backend بتاعك

  constructor(private http: HttpClient) {}

  // إنشاء كارت جديد أو إضافة منتج
  createCart(cartData: { id: string; quantity: number }): Observable<any> {
    return this.http.post(this.apiUrl, cartData, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${sessionStorage.getItem("token") || ''}`
      })
    });
  }

  // الحصول على بيانات الكارت
  getCart(): Observable<any> {
    return this.http.get(this.apiUrl, {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${sessionStorage.getItem("token") || ''}`
      })
    });
  }
}

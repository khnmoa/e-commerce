import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth';
import { environment } from '../../../environments/environment';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { IOrderRes } from '../models/order.model';
import { ICartRes } from '../models/cart-item.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private BaseUrl = environment.apiURL;
  private orderUrl = `${this.BaseUrl}/order`;
  private cartUrl = `${this.BaseUrl}/cart`;

  constructor(
    private _http: HttpClient,
    private _authS: AuthService,
    private _router: Router
  ) {}

  private getHeaders(): HttpHeaders | null {
    const token = this._authS.getToken(); // أو getAuthToken حسب عندك
    if (!token) {
      this._router.navigate(['/login']);
      return null;
    }
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  // ✅ Get All Orders (Admin)
  getAllOrders(): Observable<IOrderRes> {
    const headers = this.getHeaders();
    if (!headers) return throwError(() => new Error('User is not authenticated'));

    return this._http
      .get<IOrderRes>(`${this.orderUrl}/admin/orders`, { headers })
      .pipe(
        catchError(error => {
          console.error('Error while getting all orders:', error);
          return throwError(() => error);
        })
      );
  }

  // ✅ Update Order Status (Admin)
  updateOrderStatus(orderStatus: string, id: string): Observable<IOrderRes> {
    const headers = this.getHeaders();
    if (!headers) return throwError(() => new Error('User is not authenticated'));

    const payload = { orderStatus };
    return this._http
      .put<IOrderRes>(`${this.orderUrl}/${id}`, payload, { headers })
      .pipe(
        catchError(error => {
          console.error('Error while updating the order status:', error);
          return throwError(() => error);
        })
      );
  }

  // ✅ Get Cart Items
  getCartItems(): Observable<ICartRes> {
    const headers = this.getHeaders();
    if (!headers) return throwError(() => new Error('User is not authenticated'));

    return this._http.get<ICartRes>(this.cartUrl, { headers }).pipe(
      catchError(error => {
        if (error.status === 401) {
          this._router.navigate(['/login']);
          return throwError(() => new Error('Unauthorized. Please log in again.'));
        }
        return throwError(() => new Error('Failed to get items in cart: ' + error.message));
      })
    );
  }

  // ✅ Place Order (User)
  placeOrder(shippingAddress: string): Observable<IOrderRes> {
    const headers = this.getHeaders();
    if (!headers) return throwError(() => new Error('User is not authenticated'));

    const payload = { shippingAddress };
    return this._http
      .post<IOrderRes>(`${this.orderUrl}/placeorder`, payload, { headers })
      .pipe(
        catchError(error => {
          console.error('Error while placing order:', error);
          return throwError(() => error);
        })
      );
  }

  // ✅ Checkout (User)
  checkout(orderData: { address: string }): Observable<IOrderRes> {
    return this.placeOrder(orderData.address);
  }
}

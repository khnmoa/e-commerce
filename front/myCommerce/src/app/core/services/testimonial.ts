import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth';
import { catchError, throwError, Observable } from 'rxjs';
import { ITestimoinalsRes, ITestimonial } from '../models/testimonial.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TestimoinalsService {
  private BaseUrl: string = environment.apiURL;

  constructor(
    private _http: HttpClient,
    private router: Router,
    private _authS: AuthService
  ) {}
  getAllTestimoinals(): Observable<ITestimoinalsRes> {
    const token = this._authS.getToken();
    if (!token) {
      this.router.navigate(['/login']);
      return throwError(() => new Error('User is not authenticated'));
    }
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

    return this._http.get<ITestimoinalsRes>(`${this.BaseUrl}/testimonial/admin`, { headers })
      .pipe(
        catchError(error => {
          console.error('Error fetching testimonials:', error);
          throw error;
        })
      );
  }


  addTestimoinal(data: Partial<ITestimonial>): Observable<ITestimoinalsRes> {
    const token = this._authS.getToken();
    if (!token) {
      this.router.navigate(['/login']);
      return throwError(() => new Error('User is not authenticated'));
    }
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

    return this._http.post<ITestimoinalsRes>(`${this.BaseUrl}/testimonial`, data, { headers })
      .pipe(
        catchError(error => {
          console.error('Error adding testimonial:', error);
          throw error;
        })
      );
  }


  deleteTestimoinal(id: string): Observable<ITestimoinalsRes> {
    const token = this._authS.getToken();
    if (!token) {
      this.router.navigate(['/login']);
      return throwError(() => new Error('User is not authenticated'));
    }
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

    return this._http.patch<ITestimoinalsRes>(`${this.BaseUrl}/testimonial/admin/${id}`, {}, { headers })
      .pipe(
        catchError(error => {
          console.error('Error deleting testimonial:', error);
          throw error;
        })
      );
  }
}

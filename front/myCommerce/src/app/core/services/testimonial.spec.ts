import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError, Observable } from 'rxjs';

import { AuthService } from './auth';
import { environment } from '../../../environments/environment';
import { ITestimonial } from '../models/testimonial.model';
import { ITestimoinalsRes } from '../models/testimonial.model';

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


  private getHeaders(): HttpHeaders | null {
    const token = this._authS.getToken();
    if (!token) {
      this.router.navigate(['/login']);
      return null;
    }
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }


  getAllTestimoinals(): Observable<ITestimoinalsRes> {
    const headers = this.getHeaders();
    if (!headers) return throwError(() => new Error('User is not authenticated'));
    return this._http
      .get<ITestimoinalsRes>(`${this.BaseUrl}/testimonial/admin`, { headers })
      .pipe(
        catchError(error => {
          console.error('Error fetching testimonials', error);
          return throwError(() => error);
        })
      );
  }


  addTestimoinal(data: ITestimonial): Observable<ITestimonial> {
    const headers = this.getHeaders();
    if (!headers) return throwError(() => new Error('User is not authenticated'));
    return this._http
      .post<ITestimonial>(`${this.BaseUrl}/testimonial`, data, { headers })
      .pipe(
        catchError(error => {
          console.error('Error while adding testimonial', error);
          return throwError(() => error);
        })
      );
  }


  deleteTestimoinal(id: string): Observable<ITestimoinalsRes> {
    const headers = this.getHeaders();
    if (!headers) return throwError(() => new Error('User is not authenticated'));
    return this._http
      .patch<ITestimoinalsRes>(`${this.BaseUrl}/testimonial/admin/${id}`, {}, { headers })
      .pipe(
        catchError(error => {
          console.error('Error deleting testimonial', error);
          return throwError(() => error);
        })
      );
  }
}

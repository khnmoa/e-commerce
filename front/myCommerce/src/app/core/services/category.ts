import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthService } from './auth';
import { ICategory, ICategoriesRes } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private baseUrl = `${environment.apiURL}/categories`;

  constructor(
    private http: HttpClient,
    private auth: AuthService,
    private router: Router
  ) {}


  private getAuthHeaders(): HttpHeaders | null {
    const token = this.auth.getToken();
    if (!token) {
      this.router.navigate(['/login']);
      return null;
    }
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }


  getAllCategories(): Observable<ICategoriesRes> {
    return this.http.get<ICategoriesRes>(this.baseUrl).pipe(
      catchError(error => {
        console.error('Error fetching categories', error);
        return throwError(() => error);
      })
    );
  }


  getCategoryByRoute(route: string): Observable<ICategory> {
    return this.http.get<ICategory>(`${this.baseUrl}/${route}`).pipe(
      catchError(error => {
        console.error('Error fetching category', error);
        return throwError(() => error);
      })
    );
  }

 
  addNewCategory(data: ICategory): Observable<ICategory> {
    const headers = this.getAuthHeaders();
    if (!headers) return throwError(() => new Error('User is not authenticated'));

    return this.http.post<ICategory>(this.baseUrl, data, { headers }).pipe(
      catchError(error => {
        console.error('Error while adding category', error);
        return throwError(() => error);
      })
    );
  }

  updateCategory(route: string, data: ICategory): Observable<ICategory> {
    const headers = this.getAuthHeaders();
    if (!headers) return throwError(() => new Error('User is not authenticated'));

    return this.http.put<ICategory>(`${this.baseUrl}/${route}`, data, { headers }).pipe(
      catchError(error => {
        console.error('Error occurred when updating category', error);
        return throwError(() => error);
      })
    );
  }


  deleteCategory(route: string, isDeleted: boolean): Observable<ICategoriesRes> {
    const headers = this.getAuthHeaders();
    if (!headers) return throwError(() => new Error('User is not authenticated'));

    const payload = { isDeleted };
    return this.http.patch<ICategoriesRes>(`${this.baseUrl}/delete/${route}`, payload, { headers }).pipe(
      catchError(error => {
        console.error('Error occurred when deleting category', error);
        return throwError(() => error);
      })
    );
  }


  restoreCategory(route: string): Observable<ICategoriesRes> {
    const headers = this.getAuthHeaders();
    if (!headers) return throwError(() => new Error('User is not authenticated'));

    return this.http.patch<ICategoriesRes>(`${this.baseUrl}/restore/${route}`, {}, { headers }).pipe(
      catchError(error => {
        console.error('Error occurred when restoring category', error);
        return throwError(() => error);
      })
    );
  }
}

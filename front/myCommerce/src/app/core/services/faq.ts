import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IFaq, IFaqRes } from '../models/faq.model';
import { environment } from '../../../environments/environment';
import { catchError, throwError } from 'rxjs';
import { AuthService } from './auth';

@Injectable({
  providedIn: 'root'
})
export class FaqService {
  private BaseUrl = environment.apiURL;  

  constructor(
    private _http: HttpClient,
    private router: Router,
    private _route: ActivatedRoute,
    private _auth: AuthService
  ) {}

  // ✅ Get all FAQs
  getAllFaq() {
    return this._http.get<IFaqRes>(`${this.BaseUrl}/faq`).pipe(
      catchError(error => {
        console.error('Error fetching FAQs:', error);
        return throwError(() => error);
      })
    );
  }

  // ✅ Add FAQ
  addNewFaq(data: IFaq) {
    const token = this._auth.getToken();
    if (!token) {
      this.router.navigate(['/login']);
      return throwError(() => new Error('User is not authenticated'));
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

    const orderedData = {
      question: data.question,
      answer: data.answer
    };

    return this._http.post<IFaqRes>(`${this.BaseUrl}/faq`, orderedData, { headers }).pipe(
      catchError(err => {
        console.error('Error adding FAQ:', err);
        return throwError(() => err);
      })
    );
  }

  // ✅ Edit FAQ
  editFaq(id: string, data: IFaq) {
    const token = this._auth.getToken();
    if (!token) {
      this.router.navigate(['/login']);
      return throwError(() => new Error('User is not authenticated'));
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

    const orderedData = {
      question: data.question,
      answer: data.answer
    };

    return this._http.put<IFaqRes>(`${this.BaseUrl}/faq/${id}`, orderedData, { headers }).pipe(
      catchError(err => {
        console.error('Error editing FAQ:', err);
        return throwError(() => err);
      })
    );
  }

  // ✅ Delete FAQ
  deleteFaq(id: string) {
    const token = this._auth.getToken();
    if (!token) {
      this.router.navigate(['/login']);
      return throwError(() => new Error('User is not authenticated'));
    }

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    });

    return this._http.delete<IFaqRes>(`${this.BaseUrl}/faq/${id}`, { headers }).pipe(
      catchError(err => {
        console.error('Error deleting FAQ:', err);
        return throwError(() => err);
      })
    );
  }
}

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { environment } from '../../../environments/environment';
import { IUserData, IUserDataRes } from '../models/user.model';
import { AuthService } from './auth';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class User {


  constructor(private _http:HttpClient, private _authS:AuthService, private _router:Router){ }
  BaseUrl = environment.apiURL +'/users'
  getUser(){
     const token = this._authS.getToken();
      if (!token) {
        this._router.navigate(['/login']);
        return throwError(() => new Error('User is not authenticated'));
      }
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      });
    return this._http.get<IUserDataRes>(`${this.BaseUrl}/user` , {headers}).pipe(
      catchError(error => {
        console.log(error)
        throw error
      })
    )
  }
  getCurrentUser() {
  return JSON.parse(localStorage.getItem('user') || '{}');
}

}
export { AuthService };


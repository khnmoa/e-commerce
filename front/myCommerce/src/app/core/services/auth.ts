import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ILogin, ILoginRes, IUser } from '../models/user.model';
import { environment } from '../../../environments/environment';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { ActivatedRoute, Router, Routes } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuth = new BehaviorSubject<IUser | null>(null);
  public isAuth$ = this.isAuth.asObservable();
  private url = environment.apiURL + '/users';
  private token_key = 'token';
  private user_key = 'user';

  constructor(
    private _http: HttpClient,
    private _router: Router,
    private _activatedRoute: ActivatedRoute
  ) {}

  login(data: ILogin) {
    return this._http.post<ILoginRes>(this.url + '/login', data).pipe(
      tap((res) => {
        const token = res.token;
        if (token) {
          this.storeToken(token);
          const decode = this.decodeToken(token);
          this.isAuth.next(decode);

          if (decode) {
            localStorage.setItem(this.user_key, JSON.stringify(decode)); // 
          }

          if (decode?.role) {
            console.log('role:', decode.role);
            this.loginRouting(decode.role);
          }
        }
      })
    );
  }

  loginRouting(role: string) {
    const query = this._activatedRoute.snapshot.queryParams;

    if (query['returnurl']) {
      const returnUrl = query['returnurl'];

      if (role === 'admin' && returnUrl.startsWith('/Dashboard')) {
        this._router.navigate([returnUrl]);
        return;
      }

      if (role === 'user' && returnUrl.startsWith('/home')) {
        this._router.navigate([returnUrl]);
        return;
      }
    }

    if (role === 'admin') {
      this._router.navigate(['/Dashboard']);
    } else {
      this._router.navigate(['/home']);
    }
  }

  isLoggedin(): IUser | null {
    const token = this.getToken();
    if (token) {
      const user = this.decodeToken(token);
      if (user) {
        return user;
      }
    }

    const userStr = localStorage.getItem(this.user_key);
    return userStr ? JSON.parse(userStr) : null;
  }

  ininitLogin() {
    this.isAuth.next(this.isLoggedin());
  }

  isUserLoggedin(): boolean {
    return this.isLoggedin() !== null;
  }

  getUserRole(): string | null {
    const user = this.isLoggedin();
    return user?.role ?? null;
  }

  logout() {
    localStorage.removeItem(this.token_key);
    localStorage.removeItem(this.user_key);
    this.isAuth.next(null);

    const routes = this._router.config;
    const currentURL = this._router.url;
    const isSecure = this.isSecureRoute(currentURL, routes);

    if (isSecure) {
      this._router.navigate(['/login']);
    }
  }

  private isSecureRoute(url: string, routes: Routes): boolean {
    for (const myRoute of routes) {
      if (url.startsWith('/' + myRoute.path)) {
        if (myRoute.canActivate?.length) {
          return true;
        }
        if (myRoute.children) {
          return this.isSecureRoute(url, myRoute.children);
        }
      }
    }
    return false;
  }

  private decodeToken(token: string): IUser | null {
    try {
      const decode = jwtDecode<IUser>(token);
      if (!decode) return null;

      if (decode.exp) {
        const expiry = decode.exp * 1000;
        if (expiry > Date.now()) {
          return decode;
        }
      }
      return null;
    } catch {
      return null;
    }
  }

  private storeToken(token: string) {
    localStorage.setItem(this.token_key, token);
  }

  getToken() {
    return localStorage.getItem(this.token_key);
  }
}

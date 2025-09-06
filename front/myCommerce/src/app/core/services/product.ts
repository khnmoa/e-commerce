import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { IProduct } from '../models/product.model';
import { IProductRes } from '../models/productAdmin';

export interface ProductListResponse {
  data: {
    products: IProduct[];
  };
  total?: number;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private base = `${environment.apiURL}/products`;

  constructor(private http: HttpClient) {}

  getProducts(filters?: any): Observable<{ msg: string; data: IProductRes[] }> {
    let params = new HttpParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          params = params.set(key, String(value));
        }
      });
    }
    return this.http.get<{ msg: string; data: IProductRes[] }>(this.base, { params });
  }
  getProductByRoute(route: string): Observable<IProductRes> {
    return this.http.get<IProductRes>(`${this.base}/route/${route}`);
  }


  deleteProduct(route: string, isDeleted: boolean): Observable<{ msg: string }> {
    return this.http.patch<{ msg: string }>(`${this.base}/${route}/delete`, { isDeleted });
  }


  restoreProduct(route: string): Observable<{ msg: string }> {
    return this.http.patch<{ msg: string }>(`${this.base}/${route}/restore`, {});
  }


  updateProduct(route: string, formData: FormData): Observable<{ msg: string }> {
    return this.http.put<{ msg: string }>(`${this.base}/${route}`, formData);
  }

  list(params?: {
    q?: string;
    categoryId?: string;
    sort?: 'price' | 'name' | 'createdAt';
    dir?: 'asc' | 'desc';
    page?: number;
    limit?: number;
  }): Observable<ProductListResponse> {
    let httpParams = new HttpParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== null && value !== undefined && value !== '') {
          httpParams = httpParams.set(key, String(value));
        }
      });
    }
    return this.http.get<ProductListResponse>(this.base, { params: httpParams });
  }


  byId(id: string): Observable<IProduct> {
    return this.http.get<IProduct>(`${this.base}/${id}`);
  }
  addProduct(formData: FormData): Observable<{ msg: string; data: IProduct }> {
  return this.http.post<{ msg: string; data: IProduct }>(this.base, formData);
}
}

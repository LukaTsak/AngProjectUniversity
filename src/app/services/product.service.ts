import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product';

export interface ProductFilters {
  vegeterian?: boolean;
  nuts?: boolean | null;
  spiciness?: number | null;
  categoryId?: number | null;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private baseUrl = 'https://restaurant.stepprojects.ge';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/api/Products/GetAll`);
  }

  getFiltered(filters: ProductFilters): Observable<Product[]> {
    let params = new HttpParams();
    if (filters.vegeterian !== undefined) {
      params = params.set('vegeterian', filters.vegeterian);
    }
    if (filters.nuts !== null && filters.nuts !== undefined) {
      params = params.set('nuts', filters.nuts);
    }
    if (filters.spiciness !== null && filters.spiciness !== undefined) {
      params = params.set('spiciness', filters.spiciness);
    }
    if (filters.categoryId !== null && filters.categoryId !== undefined) {
      params = params.set('categoryId', filters.categoryId);
    }
    return this.http.get<Product[]>(`${this.baseUrl}/api/Products/GetFiltered`, { params });
  }
}

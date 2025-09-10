import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private base = '/api/products';   // ✅ use proxy

  constructor(private http: HttpClient) {}

  // ✅ returns { total, items }
  getProducts(
    q?: string,
    category?: string,
    minPrice?: number,
    maxPrice?: number,
    page = 1,
    pageSize = 12
  ): Observable<{ total: number; items: Product[] }> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());

    if (q) params = params.set('q', q);
    if (category) params = params.set('category', category);
    if (minPrice != null) params = params.set('minPrice', minPrice.toString());
    if (maxPrice != null) params = params.set('maxPrice', maxPrice.toString());

    console.log('📡 Calling backend:', this.base, 'with params:', params.toString());

    return this.http.get<{ total: number; items: Product[] }>(this.base, { params }).pipe(
      tap({
        next: (res) => console.log('✅ Response from backend:', res),
        error: (err) => console.error('❌ Error from backend:', err)
      })
    );
  }

  getCategories(): Observable<string[]> {
    console.log('📡 Calling backend:', `${this.base}/categories`);
    return this.http.get<string[]>(`${this.base}/categories`).pipe(
      tap({
        next: (res) => console.log('✅ Categories from backend:', res),
        error: (err) => console.error('❌ Error fetching categories:', err)
      })
    );
  }
}

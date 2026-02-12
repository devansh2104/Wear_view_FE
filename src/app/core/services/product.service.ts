import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Product, PaginatedResponse } from '../models/inventory.models';

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    private apiUrl = `${environment.apiBaseUrl}`;
    private http = inject(HttpClient);

    getProducts(page: number = 0, size: number = 10, sort?: string): Observable<PaginatedResponse<Product>> {
        let params = new HttpParams()
            .set('page', page)
            .set('size', size);

        if (sort) {
            params = params.set('sort', sort);
        }

        return this.http.get<PaginatedResponse<Product>>(`${this.apiUrl}/inventory/products`, { params });
    }

    getProduct(id: number): Observable<Product> {
        return this.http.get<Product>(`${this.apiUrl}/inventory/products/${id}`);
    }

    searchProducts(query: string): Observable<Product[]> {
        return this.http.get<Product[]>(`${this.apiUrl}/search`, { params: { q: query } });
    }

    filterProducts(min?: number, max?: number): Observable<Product[]> {
        let params = new HttpParams();
        if (min !== undefined) params = params.set('min', min);
        if (max !== undefined) params = params.set('max', max);
        return this.http.get<Product[]>(`${this.apiUrl}/search/filter`, { params });
    }
}

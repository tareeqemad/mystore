import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of } from 'rxjs';
import { Product } from '../models/product';

// Service for fetching product data
@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private productsUrl = '/assets/data.json';

  constructor(private http: HttpClient) {}

  // Get all products
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.productsUrl).pipe(
      catchError(error => {
        return of([]);
      })
    );
  }

  // Get product by ID
  getProduct(id: number): Observable<Product | undefined> {
    return this.getProducts().pipe(
      map(products => {
        const product = products.find(p => p.id === id);
        return product;
      }),
      catchError(error => {
        return of(undefined);
      })
    );
  }
}

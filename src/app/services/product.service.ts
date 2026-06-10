import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { tap, throwError } from "rxjs";
import { Observable } from "rxjs/internal/Observable";
import { catchError } from "rxjs/internal/operators/catchError";
import { map } from "rxjs/internal/operators/map";

@Injectable({
    providedIn: "root"
})
export class ProductService {
    constructor(private http: HttpClient) {}

    private apiUrl = 'https://dummyjson.com/products';

    getProducts(): Observable<any[]>{
        return this.http.get<any>(this.apiUrl).pipe(
            // tap((response:any)=> console.log('Products fetched:', response.products)),
            map((response: any) => response.products),
            catchError((error) => {
                console.error('Error fetching products:', error);
                return throwError(() => error);
            })
        );
    }

    getProductById(id: number): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
            catchError((error) => {
                console.error(`Error fetching product with id ${id}:`, error);
                return throwError(() => error);
            })
        );
    }
}
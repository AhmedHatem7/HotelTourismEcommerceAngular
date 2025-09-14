import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductsServiceService {
 private _httpclient = inject(HttpClient);
  constructor() { }
  getProducts():Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
     
    });
    return this._httpclient.get('http://localhost:5158/api/Product/AllProducts', { headers });
  }

getProductById(id: number): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this._httpclient.get(`http://localhost:5158/api/Product/GetProductWithWishById/${id}`, { headers });
  }

  getProductsByCategoryName(categoryName: string): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this._httpclient.get(`http://localhost:5158/api/Product/searchByCategory?name=${categoryName}`, { headers });
  }
getProductsByCategoryId(categoryid: number): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this._httpclient.get(`http://localhost:5158/api/Product/GetProductById?id=${categoryid}`, { headers });
  }
     
getAllProductsByCategory(): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this._httpclient.get(`http://localhost:5158/api/Product/categories`, { headers });
  }
     

}

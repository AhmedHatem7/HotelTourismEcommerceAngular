import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, Observer } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductCartServiceService {
   private readonly _httpclient = inject(HttpClient);
  constructor() { }
  addToCart(id: number, quantity: number):Observable<any>  {
     const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    const body = { id, quantity };
    return this._httpclient.post(`http://localhost:5158/api/ProductCart/AddToCart?id=${id}&quantity=${quantity}`, {}, { headers });
  }
  getCartItems():Observable<any>  {
     const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this._httpclient.get<any>('http://localhost:5158/api/ProductCart/CartItems', { headers });
  }
  clearItemFromProductsCart(itemId:number):Observable<any>{
     const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });  
return this._httpclient.delete(`http://localhost:5158/api/ProductCart/RemoveItem?id=${itemId}`,{headers})
  }
  clearproductCartItems():Observable<any>{
     const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });  
return this._httpclient.delete(`http://localhost:5158/api/ProductCart/clearCart`,{headers})
  }

}

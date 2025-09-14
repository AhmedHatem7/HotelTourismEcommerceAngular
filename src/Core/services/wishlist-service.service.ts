import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WishlistServiceService {
  private _httpclient = inject(HttpClient);
  constructor() { }
  getWishlistItems(): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
     
    });
    return this._httpclient.get('http://localhost:5158/api/Wishlist', { headers });
  }
AdditemToWishlist(itemId: number): Observable<any> {
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`,
  });

  return this._httpclient.post(
    `http://localhost:5158/api/Wishlist/${itemId}`,
    {}, 
    { headers }
  );
}
 deleteItemFromWishlist(itemId: number): Observable<any> {
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`,
  });
  return this._httpclient.delete(`http://localhost:5158/api/Wishlist/${itemId}`, { headers });
}
 DeleteWithlist(): Observable<any> {
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`,
  });
  return this._httpclient.delete(`http://localhost:5158/api/Wishlist/clear wishlist`, { headers });
}
  

}

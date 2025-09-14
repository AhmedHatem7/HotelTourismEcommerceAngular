import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IRoomCartItems } from '../interfaces/iroom-cart-items';

@Injectable({
  providedIn: 'root'
})
export class VisitorPlacesCartService {

  
     private _httpclient = inject(HttpClient);
  constructor() { }
  addPlaceToCart(body:any): Observable<any> {
   const token = localStorage.getItem('token');
const headers = new HttpHeaders({
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json'
});

return this._httpclient.post(`http://localhost:5158/api/TouristCart/add`, body, { headers });

}

getPlacesCartItems(): Observable<any> 
{
  const token = localStorage.getItem('token');
 const headers = new HttpHeaders({
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json'
});
  return this._httpclient.get('http://localhost:5158/api/TouristCart', { headers });
}
RemoveItemFromRoomCart(id: number): Observable<any>
 {
    const token = localStorage.getItem('token');
const headers = new HttpHeaders({
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json'
});
  return this._httpclient.delete(`http://localhost:5158/api/TouristCart/remove/${id}`, { headers });
 }
RemoveRoomCart(): Observable<any> 
{
      const token = localStorage.getItem('token');
const headers = new HttpHeaders({
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json'
});
  return this._httpclient.delete(`http://localhost:5158/api/TouristCart/clear`, { headers });
}

deletePlaceFromCart(itemId:number):Observable<any>{
   const token = localStorage.getItem('token');
const headers = new HttpHeaders({
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json'
});
 return this._httpclient.delete(`http://localhost:5158/api/TouristCart/remove/${itemId}`, { headers });
}

}
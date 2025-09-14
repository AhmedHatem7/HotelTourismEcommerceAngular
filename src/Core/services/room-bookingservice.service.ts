import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { IRoomCartItems } from '../interfaces/iroom-cart-items';

@Injectable({
  providedIn: 'root'
})
export class RoomBookingserviceService {
 private  _httpclient = inject(HttpClient);
  private roomCartItemsSubject = new BehaviorSubject<IRoomCartItems[]>([]);
roomCartItems$ = this.roomCartItemsSubject.asObservable(); // public observable

// Setter
setRoomCartItems(items: IRoomCartItems[]) {
  this.roomCartItemsSubject.next(items);
}

// Getter (optional)
getRoomCartItems(): IRoomCartItems[] {
  return this.roomCartItemsSubject.value;
}
  constructor() { }
  addRoomToCart(body:any):Observable<any>{
    const token = localStorage.getItem('token');
   const headers = new HttpHeaders({
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json'
});
    return this._httpclient.post(`http://localhost:5158/api/RoomCart/add`,body, { headers });
  }


  
getRoomCart(): Observable<any> 
{
  const token = localStorage.getItem('token');
   const headers = new HttpHeaders({
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json'
});
  return this._httpclient.get('http://localhost:5158/api/RoomCart', { headers });
}
RemoveItemFromRoomCart(id: number): Observable<any>
 {
    const token = localStorage.getItem('token');
  const headers = { Authorization: `${token}` };
  return this._httpclient.delete(`http://localhost:5158/api/RoomCart/remove/${id}`, { headers });
 }
RemoveRoomCart(): Observable<any> 
{
         const token = localStorage.getItem('token');
const headers = new HttpHeaders({
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json'
});
  return this._httpclient.delete(`http://localhost:5158/api/RoomCart/clear`, { headers });
}


  }

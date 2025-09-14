import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RoomservicesService {
   _httpclient=inject(HttpClient);
  constructor() { }
  getRoomById(id:number): Observable<any> 
{
  const token = localStorage.getItem('token');
 const headers = new HttpHeaders({
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json'
});
 return this._httpclient.get(`http://localhost:5158/api/Room/${id}`, { headers });

}

// changeRoomStatus(id:number):Observable<any>{
  
//  const token = localStorage.getItem('token');
//  const headers = new HttpHeaders({
//   Authorization: `Bearer ${token}`,
  
// });
// return this._httpclient.patch(`http://localhost:5158/api/Room/${id}/status?status=Avilable`,{},{headers})
// }
changeRoomStatus(id: number): Observable<any> {
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders({
    Authorization: `Bearer ${token}`
  });

  return this._httpclient.patch(
    
    `http://localhost:5158/api/Room/${id}/status?status=reserved`,
    {},
    { headers ,responseType: 'text' } 
  );
}


}

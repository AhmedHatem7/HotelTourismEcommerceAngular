import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HotelsService {
   private readonly _httpclient = inject(HttpClient);

  constructor() { }
  getHotels(): Observable<any> {
    const token = localStorage.getItem('token');
   const headers = { Authorization: `${token}` };
    return this._httpclient.get('http://localhost:5158/api/Hotels/GetAll',{headers});
  }
  getHotelById(id: number): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `${token}` };
    return this._httpclient.get(`http://localhost:5158/api/Hotels/getByid?id=${id}`, { headers });
  }
}

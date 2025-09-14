import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PlacesService {
  constructor() { }
   private readonly _httpclient = inject(HttpClient);
  getPlaces(): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `${token}` };
    return this._httpclient.get('http://localhost:5158/api/UserPlaces', { headers });
}
  getPlaceById(id: number): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `${token}` };
    return this._httpclient.get(`http://localhost:5158/api/UserPlaces/${id}`, { headers });
  }

  
}

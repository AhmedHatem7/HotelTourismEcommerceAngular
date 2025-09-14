import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private readonly _httpclient=inject(HttpClient)

  constructor() { }
  login(data:any):Observable<any>{
 
   return this._httpclient.post(`http://localhost:5158/api/Auth/login`,data)
  }
}

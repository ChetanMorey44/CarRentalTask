import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';



const register_url=["http://localhost:8082/"]
@Injectable({
  providedIn: 'root'
})
export class Registerdada {
  constructor(private http: HttpClient){
    
  }
  handleSubmit(register:any): Observable<any>{
    return this.http.post(register_url + "addUser", register);
  }

  getAllUser(): Observable<any>{
    return this.http.get(register_url + "addUsers");
  }
}

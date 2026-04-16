import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { UserLoginDto, UserRegisterDto, UserRegisterResponse } from '../interfaces/userDto';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  login(dataUser: UserLoginDto):Observable<UserLoginDto> {
    return this.http.post<UserLoginDto>(this.apiUrl, dataUser); // se hace una petición POST a la API para iniciar sesión, donde se espera una respuesta del tipo UserLoginDto
  }
  register(newUser: UserRegisterDto): Observable<UserRegisterResponse> { // observable para simular una respuesta asíncrona, donde se subscribe en el observable para validar lo que sucede
    return this.http.post<UserRegisterResponse>(this.apiUrl + '/users/create', newUser); // se hace una petición POST a la API para registrar un nuevo usuario, donde se espera una respuesta del tipo UserRegisterResponseDto
  }
}

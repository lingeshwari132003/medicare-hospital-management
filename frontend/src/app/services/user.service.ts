
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SystemUser {
  userId?: number;
  fullName: string;
  username: string;
  email: string;
  password?: string;
  role: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'http://localhost:8081/api/users';

  constructor(private http: HttpClient) {}

  addUser(user: SystemUser): Observable<SystemUser> {
    return this.http.post<SystemUser>(this.apiUrl, user);
  }

  getUsers(): Observable<SystemUser[]> {
    return this.http.get<SystemUser[]>(this.apiUrl);
  }

  getUserById(id: number): Observable<SystemUser> {
    return this.http.get<SystemUser>(`${this.apiUrl}/${id}`);
  }

  updateUser(id: number, user: SystemUser): Observable<SystemUser> {
    return this.http.put<SystemUser>(`${this.apiUrl}/${id}`, user);
  }

  deleteUser(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      responseType: 'text'
    });
  }
}

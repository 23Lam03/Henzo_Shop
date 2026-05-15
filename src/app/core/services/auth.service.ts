import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { User, LoginRequest, RegisterRequest } from '@shared/models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  login(email: string, password: string): Observable<User> {
    console.log('Login attempt:', email);
    
    const mockUser: User = {
      id: 1,
      name: 'Nguyễn Văn A',
      email: email
    };

    this.currentUserSubject.next(mockUser);
    return of(mockUser);
  }

  register(data: RegisterRequest): Observable<User> {
    console.log('Register data:', data);
    
    const mockUser: User = {
      id: Date.now(),
      name: data.name,
      email: data.email
    };

    this.currentUserSubject.next(mockUser);
    return of(mockUser);
  }

  logout() {
    this.currentUserSubject.next(null);
  }

  getCurrentUser() {
    return this.currentUserSubject.value;
  }
}
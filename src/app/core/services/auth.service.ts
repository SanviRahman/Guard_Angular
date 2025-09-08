import { Injectable } from '@angular/core';
import { User } from '../models/user';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private currentUserSubject = new BehaviorSubject<User | null>(
    JSON.parse(localStorage.getItem('user') || 'null')
  );
  currentUser$ = this.currentUserSubject.asObservable();

  constructor() { }

  get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  // Fake login - replace with real API call when ready
  async login(email: string, password: string) {
    // simulate successful login
    const fakeUser: User = { id: 1, name: 'Demo User', email, token: 'fake-jwt-token' };
    localStorage.setItem('user', JSON.stringify(fakeUser));
    this.currentUserSubject.next(fakeUser);
    return fakeUser;
  }

  async register(name: string, email: string, password: string) {
    const newUser: User = { id: Date.now(), name, email, token: 'fake-jwt-token' };
    localStorage.setItem('user', JSON.stringify(newUser));
    this.currentUserSubject.next(newUser);
    return newUser;
  }

  logout() {
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
  }

  isAuthenticated(): boolean {
    return !!this.currentUserValue?.token;
  }
}

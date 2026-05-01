import { Injectable } from '@angular/core';
import { BehaviorSubject, tap } from 'rxjs';
import { ApiResponse, User } from '../../shared/models';
import { ApiService } from './api.service';

interface AuthData {
  token: string;
  user: User;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'tp_token';
  private authState = new BehaviorSubject<boolean>(this.hasValidToken());
  authState$ = this.authState.asObservable();

  constructor(private api: ApiService) {}

  login(email: string, password: string) {
    return this.api.post<ApiResponse<AuthData>>('auth/login', { email, password }).pipe(
      tap((res) => this.storeToken(res.data.token))
    );
  }

  register(name: string, email: string, password: string) {
    return this.api.post<ApiResponse<AuthData>>('auth/register', { name, email, password }).pipe(
      tap((res) => this.storeToken(res.data.token))
    );
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    this.authState.next(false);
  }

  getToken() {
    return localStorage.getItem(this.tokenKey);
  }

  isAuthenticated() {
    return this.hasValidToken();
  }

  getCurrentUser() {
    const token = this.getToken();
    if (!token) return null;
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    try {
      const payload = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(atob(payload));
    } catch {
      return null;
    }
  }

  private storeToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
    this.authState.next(true);
  }

  private hasValidToken() {
    const user = this.getCurrentUser();
    if (!user?.exp) return !!this.getToken();
    return user.exp * 1000 > Date.now();
  }
}

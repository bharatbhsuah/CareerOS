import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, AuthResponse } from '../models/auth.model';
import { User } from '../models/user.model';
import { CurrentUserService } from './current-user.service';
import { TokenStorageService } from './token-storage.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly tokenStorage = inject(TokenStorageService);
  private readonly currentUserService = inject(CurrentUserService);
  private readonly apiUrl = environment.apiUrl;

  login(payload: { email: string; password: string }): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`http://localhost:5050/api/auth/login`, payload)
      .pipe(tap((response) => this.persistSession(response)));
  }

  register(payload: {
    first_name: string;
    last_name: string;
    email: string;
    mobile?: string;
    password: string;
  }): Observable<AuthResponse> {
    debugger;
    return this.http
      .post<AuthResponse>(`http://localhost:5050/api/auth/register`, payload)
      .pipe(tap((response) => this.persistSession(response)));
  }

  forgotPassword(payload: { email: string }): Observable<ApiResponse<{ email: string }>> {
    return this.http.post<ApiResponse<{ email: string }>>(
      `${this.apiUrl}/auth/forgot-password`,
      payload
    );
  }

  me(): Observable<User> {
    return this.http.get<ApiResponse<User>>(`${this.apiUrl}/auth/me`).pipe(
      map((response) => response.data),
      tap((user) => this.currentUserService.setUser(user))
    );
  }

  hydrateUser(): Observable<User | null> {
    if (!this.tokenStorage.getToken()) {
      this.currentUserService.setUser(null);
      return of(null);
    }

    return this.me();
  }

  logout(): void {
    this.tokenStorage.clear();
    this.currentUserService.setUser(null);
  }

  private persistSession(response: AuthResponse): void {
    this.tokenStorage.setToken(response.data.token);
    this.currentUserService.setUser(response.data.user);
  }
}

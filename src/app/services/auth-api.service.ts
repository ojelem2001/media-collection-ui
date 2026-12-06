import { IUser } from '../models/user.interface';
import { ILoginRequest } from '../models/login-request.interface';
import { IAuthResponse } from '../models/auth-response.interface';
import { IRegisterRequest } from '../models/register-request.interface';
import { AUTH_MOCKS } from '../models/mocks/auth.mocks';
import { environment } from '../../environments/environment';
import { BehaviorSubject, Observable, tap, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Inject, PLATFORM_ID, Injectable, signal, computed } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { JwtHelperService } from '@auth0/angular-jwt';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'access_token';
  private readonly USER_KEY = 'current_user';

  private readonly currentUserSubject = new BehaviorSubject<IUser | null>(null);
  readonly currentUser$: Observable<IUser | null> = this.currentUserSubject.asObservable();

  /** Реактивный текущий пользователь — для zoneless-компонентов */
  readonly currentUser = signal<IUser | null>(null);

  /** Реактивный userId — computed от currentUser */
  readonly userId = computed(() => this.currentUser()?.id ?? null);

  /** Реактивный признак авторизации — для шаблонов */
  readonly isAuthenticated = computed(() => !!this.currentUser());

  private jwtHelper = new JwtHelperService();
  private isBrowser: boolean;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    if (this.isBrowser) {
      this.loadStoredAuth();
    }
  }

  login(credentials: ILoginRequest): Observable<IAuthResponse> {
    // In mock mode, simply return mocked response
    // In real mode, perform an HTTP request to the API
    this.setAuth(AUTH_MOCKS);
    return of(AUTH_MOCKS);
  }

  logout(): void {
    if (this.isBrowser) {
      localStorage.removeItem(this.TOKEN_KEY);
      localStorage.removeItem(this.USER_KEY);
    }
    this.currentUserSubject.next(null);
    this.currentUser.set(null);
  }

  getToken(): string | null {
    if (this.isBrowser) {
      return localStorage.getItem(this.TOKEN_KEY);
    }
    return null;
  }

  /**
   * Проверка валидности токена (не «авторизован ли пользователь», а «жив ли токен»).
   * Переименовано из isAuthenticated(), чтобы не конфликтовать с сигналом.
   */
  hasValidToken(): boolean {
    const token = this.getToken();
    if (!token) return false;
    return !this.jwtHelper.isTokenExpired(token);
  }

  register(userData: IRegisterRequest): Observable<IAuthResponse> {
    return this.http.post<IAuthResponse>(`${environment.apiUrl}/api/users/register`, userData)
      .pipe(
        tap(response => this.setAuth(response))
      );
  }

  private setAuth(authData: IAuthResponse): void {
    if (this.isBrowser) {
      localStorage.setItem(this.TOKEN_KEY, authData.token);
      localStorage.setItem(this.USER_KEY, JSON.stringify(authData.user));
    }
    this.currentUserSubject.next(authData.user);
    this.currentUser.set(authData.user);   // ← синхронизируем сигнал
  }

  private loadStoredAuth(): void {
    const token = this.getToken();
    if (token && !this.jwtHelper.isTokenExpired(token)) {
      const userJson = localStorage.getItem(this.USER_KEY);
      if (userJson) {
        try {
          const user = JSON.parse(userJson);
          this.currentUserSubject.next(user);
          this.currentUser.set(user);   // ← синхронизируем сигнал
        } catch {
          this.clearStoredAuth();
        }
      }
    } else {
      this.clearStoredAuth();
    }
  }

  private clearStoredAuth(): void {
    if (this.isBrowser) {
      localStorage.removeItem(this.TOKEN_KEY);
      localStorage.removeItem(this.USER_KEY);
    }
  }
}
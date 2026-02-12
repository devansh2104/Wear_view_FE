import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse, RegisterRequest, ResendOtpRequest, VerifyOtpRequest, ForgotPasswordRequest, ResetPasswordRequest } from '../models/auth.models';
import { User } from '../models/user.models';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = `${environment.apiBaseUrl}/auth`;

    private userSubject = new BehaviorSubject<User | null>(null);
    public user$ = this.userSubject.asObservable();

    private tokenKey = 'authToken';

    constructor(private http: HttpClient) {
        // Ideally user state would be persisted or re-fetched on app load
        // For now starts null
        const token = this.getToken();
        if (token) {
            // Ideally verify token or fetch user profile from API here
        }
    }

    // Authentication

    register(request: RegisterRequest): Observable<string> {
        return this.http.post<string>(`${this.apiUrl}/register`, request, { responseType: 'text' as 'json' });
    }

    login(request: LoginRequest): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(`${this.apiUrl}/login`, request).pipe(
            tap(response => {
                if (response && response.token) {
                    this.setToken(response.token);
                    // Assuming user data is fetched separately
                    // this.fetchUserProfile();
                }
            })
        );
    }

    verifyOtp(request: VerifyOtpRequest): Observable<string> {
        return this.http.post<string>(`${this.apiUrl}/verify-otp`, request, { responseType: 'text' as 'json' });
    }

    resendOtp(request: ResendOtpRequest): Observable<string> {
        return this.http.post<string>(`${this.apiUrl}/resend-otp`, request, { responseType: 'text' as 'json' });
    }

    forgotPassword(request: ForgotPasswordRequest): Observable<string> {
        return this.http.post<string>(`${this.apiUrl}/forgot-password`, request, { responseType: 'text' as 'json' });
    }

    resetPassword(request: ResetPasswordRequest): Observable<string> {
        return this.http.post<string>(`${this.apiUrl}/reset-password`, request, { responseType: 'text' as 'json' });
    }

    // Token Management

    getToken(): string | null {
        return localStorage.getItem(this.tokenKey);
    }

    setToken(token: string): void {
        localStorage.setItem(this.tokenKey, token);
    }

    removeToken(): void {
        localStorage.removeItem(this.tokenKey);
    }

    logout(): void {
        this.removeToken();
        this.userSubject.next(null);
        // Redirect to login handled by UI
    }

    isAuthenticated(): boolean {
        return !!this.getToken();
    }
}

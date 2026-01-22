import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TokenService {
    private readonly TOKEN_KEY = 'auth_token';
    private readonly USER_KEY = 'auth_user';
    private http = inject(HttpClient);
    private router = inject(Router);
    private apiUrl = `${environment.backend_url}/api/auth`;

    currentUser = signal<any>(this.getStoredUser());

    private getStoredUser() {
        const user = localStorage.getItem(this.USER_KEY);
        try { return user ? JSON.parse(user) : null; } catch { return null; }
    }

    /**
     * Permet la connexion avec le login ou l'email
     */
    login(credentials: any): Observable<any> {
        // Transformation pour correspondre au backend
        const loginPayload = {
            login: credentials.email,
            password: credentials.password
        };

        return this.http.post<any>(`${this.apiUrl}/login`, loginPayload).pipe(
            tap(response => {
                // Extraction du token depuis ApiResponse.data
                const jwtData = response.data;
                if (jwtData && jwtData.token) {
                    localStorage.setItem(this.TOKEN_KEY, jwtData.token);
                    localStorage.setItem(this.USER_KEY, JSON.stringify(jwtData));
                    this.currentUser.set(jwtData);
                }
            })
        );
    }

    getToken(): string | null { return localStorage.getItem(this.TOKEN_KEY); }
    isLoggedIn(): boolean { return !!this.getToken(); }

    logout() {
        localStorage.clear();
        this.currentUser.set(null);
        this.router.navigate(['/auth/connexion']);
    }
}

import { Injectable, signal, inject } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class TokenService {
    private readonly TOKEN_KEY = 'auth_token';
    private readonly USER_KEY = 'auth_user';
    private router = inject(Router);

    currentUser = signal<any>(this.getStoredUser());

    private getStoredUser() {
        const user = localStorage.getItem(this.USER_KEY);
        try { return user ? JSON.parse(user) : null; } catch { return null; }
    }

    // Correction : Ajout de la méthode saveToken qui était manquante
    saveToken(token: string): void {
        localStorage.setItem(this.TOKEN_KEY, token);
    }

    saveUser(user: any): void {
        localStorage.setItem(this.USER_KEY, JSON.stringify(user));
        this.currentUser.set(user);
    }

    getToken(): string | null {
        return localStorage.getItem(this.TOKEN_KEY);
    }

    isTokenExpired(): boolean {
        const token = this.getToken();
        if (!token) return true;
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return (Math.floor((new Date).getTime() / 1000)) >= payload.exp;
        } catch { return true; }
    }

    isLoggedIn(): boolean {
        return !!this.getToken() && !this.isTokenExpired();
    }

    logout() {
        localStorage.clear();
        this.currentUser.set(null);
        this.router.navigate(['/auth/connexion']);
    }
}

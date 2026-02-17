import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { TokenService } from './token.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private http = inject(HttpClient);
    private tokenService = inject(TokenService);
    private apiUrl = `${environment.backend_url}/api/auth`;

    login(credentials: any): Observable<any> {
        // Le backend attend 'login' (voir LoginRequest.java)
        const loginPayload = {
            login: credentials.email,
            password: credentials.password
        };

        return this.http.post<any>(`${this.apiUrl}/login`, loginPayload).pipe(
            tap(response => {
                // Le backend répond avec ApiResponse (voir ApiResponse.java et JwtResponse.java)
                if (response && response.data && response.data.token) {
                    this.tokenService.saveToken(response.data.token);
                    this.tokenService.saveUser(response.data);
                }
            })
        );
    }

    register(userData: any): Observable<any> {
        return this.http.post(`${this.apiUrl}/register`, userData);
    }
}

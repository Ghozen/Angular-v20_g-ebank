// services/auth.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserDTO } from '@/shared/model/interface';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private http = inject(HttpClient);
    private readonly API_URL = environment.backend_url+'/api/auth';

    register(userData: UserDTO): Observable<any> {
        // Appel vers l'endpoint @PostMapping("/register")
        return this.http.post(`${this.API_URL}/register`, userData);
    }
}

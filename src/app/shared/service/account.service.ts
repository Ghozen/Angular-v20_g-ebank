import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Account } from '@/shared/model/interface';


@Injectable({ providedIn: 'root' })
export class AccountService {
    private http = inject(HttpClient);
    private readonly API_URL = `${environment.backend_url}/api/accounts`;

    /**
     * 1) Récupère l'historique des transactions
     * Correspond au TransactionController backend
     */
    getTransactionHistory(): Observable<any[]> {
        return this.http.get<any[]>(`${this.API_URL}/transactions`);
    }

    /**
     * 2) Télécharge le relevé bancaire en format PDF
     * Correspond au PDFStatementController backend
     */
    downloadStatement(period: string): Observable<Blob> {
        // On précise responseType: 'blob' pour gérer le flux binaire du PDF
        return this.http.get(`${this.API_URL}/pdf-statements/download?period=${period}`, {
            responseType: 'blob'
        });
    }

    /**
     * 3) Crée un nouveau compte bancaire
     * Correspond à la méthode saveAccount du AccountController
     */
    createAccount(accountData: any): Observable<Account> {
        return this.http.post<Account>(`${this.API_URL}/accounts`, accountData);
    }

    /**
     * Récupère les détails du compte principal
     */
    getAccountDetails(): Observable<Account> {
        return this.http.get<Account>(`${this.API_URL}/accounts/details`);
    }



    // Récupère tous les comptes (admin)
    getAccounts(): Observable<Account[]> {
        return this.http.get<Account[]>(`${this.API_URL}/all`);
    }

    // Récupère les comptes d'un utilisateur spécifique
    getUserAccounts(userId: number): Observable<Account[]> {
        return this.http.get<Account[]>(`${this.API_URL}/my-accounts/${userId}`);
    }

}

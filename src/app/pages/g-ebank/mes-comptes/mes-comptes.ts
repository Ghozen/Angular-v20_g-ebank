import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccountService } from '@/shared/service/account.service';
import { TableModule } from 'primeng/table';

@Component({
    selector: 'app-mes-comptes',
    standalone: true,
    imports: [CommonModule, TableModule],
    templateUrl: './mes-comptes.html'
})
export class MesComptesComponent implements OnInit {
    private accountService = inject(AccountService);
    accounts: any[] = [];

    ngOnInit() {
        this.loadAccounts();
    }

    loadAccounts() {
        this.accountService.getAccounts().subscribe({
            next: (data) => {
                this.accounts = data;
            },
            error: (err) => console.error('Erreur API:', err)
        });
    }
}

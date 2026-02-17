import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccountService } from '@/shared/service/account.service';
import { Account, Transaction } from '@/shared/model/interface';

// PrimeNG Modules
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { TooltipModule } from 'primeng/tooltip';
import { DividerModule } from 'primeng/divider';
import { CompteEditComponent } from '@/pages/g-ebank/compte/compte-edit/compte-edit.component';

@Component({
    selector: 'app-compte-display',
    standalone: true,
    imports: [CommonModule, TableModule, ButtonModule, CardModule, TagModule, DialogModule, TooltipModule, DividerModule, CompteEditComponent],
    templateUrl: './compte-display.component.html',
    styleUrls: ['./compte-display.component.scss']
})
export class CompteDisplayComponent implements OnInit {
    private accountService = inject(AccountService);

    // Utilisation de signaux pour une meilleure performance Angular 20
    account = signal<Account | null>(null);
    transactions = signal<Transaction[]>([]);
    loading = signal<boolean>(true);
    displayNewAccountModal = signal<boolean>(false);

    ngOnInit() {
        this.loadAccountData();
    }

    loadAccountData() {
        this.loading.set(true);
        this.accountService.getAccountDetails().subscribe({
            next: (data) => {
                this.account.set(data);
                this.loadTransactions();
            },
            error: () => this.loading.set(false)
        });
    }

    loadTransactions() {
        this.accountService.getTransactionHistory().subscribe({
            next: (data) => {
                this.transactions.set(data);
                this.loading.set(false);
            },
            error: () => this.loading.set(false)
        });
    }

    onOpenNewAccount() {
        this.displayNewAccountModal.set(true);
    }

    onDownloadPDF() {
        const currentAccount = this.account();
        this.accountService.downloadStatement('current_month').subscribe((blob: Blob) => {
            const downloadURL = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = downloadURL;
            link.download = `releve_bancaire_${currentAccount?.numeroCompte}.pdf`;
            link.click();
        });
    }

    // Méthode pour gérer la création du compte depuis le dialogue
    handleSaveAccount(data: any) {
        this.accountService.createAccount(data).subscribe({
            next: (newAccount) => {
                this.displayNewAccountModal.set(false);
                this.loadAccountData(); // Rafraîchir l'affichage
            },
            error: (err) => console.error('Erreur lors de la création', err)
        });
    }
}

import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';

@Component({
    selector: 'app-banking-landing',
    standalone: true,
    imports: [CommonModule, RouterModule, ButtonModule, RippleModule],
    templateUrl: './banking-landing.html',
    styleUrl: './banking-landing.scss'
})
export class BankingLanding {

    router = inject(Router);
    // Logique pour la gestion du scroll ou animations
    navigateToLogin() {
        this.router.navigate(['/auth/connexion']);


    }

    navigateToRegister() {
        this.router.navigate(['auth/enregistrement']);

    }
}

import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { AuthService } from '@/shared/service/auth.service'; // Utiliser AuthService

@Component({
    selector: 'app-connexion',
    standalone: true,
    imports: [
        CommonModule, RouterModule, ReactiveFormsModule,
        ButtonModule, InputTextModule, PasswordModule, RippleModule, ToastModule
    ],
    providers: [MessageService],
    templateUrl: './connexion.html',
    styleUrl: './connexion.scss'
})
export class Connexion implements OnInit {
    private fb = inject(FormBuilder);
    private router = inject(Router);
    private authService = inject(AuthService);
    private messageService = inject(MessageService);

    loginForm!: FormGroup;
    loading: boolean = false;

    ngOnInit() {
        this.loginForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(8)]]
        });
    }

    onLogin() {
        if (this.loginForm.valid) {
            this.authService.login(this.loginForm.value).subscribe({
                next: () => {
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Succès',
                        detail: 'Authentification réussie'
                    });
                    // Redirection vers le futur composant mes-comptes
                    setTimeout(() => this.router.navigate(['/app/mes-comptes']), 600);
                },
                error: () => {
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Erreur',
                        detail: 'Identifiants invalides'
                    });
                }
            });
        }
    }

  /*
    onLogin() {
        if (this.loginForm.valid) {
            this.loading = true;
            this.authService.login(this.loginForm.value).subscribe({
                next: () => {
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Bienvenue',
                        detail: 'Connexion réussie...'
                    });
                    // Redirection vers l'espace client (mes-comptes)
                    setTimeout(() => this.router.navigate(['/app/mes-comptes']), 1000);
                },
                error: (err) => {
                    this.loading = false;
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Échec',
                        detail: 'Email ou mot de passe incorrect.'
                    });
                }
            });
        }
    }
*/
    navigateToRegister() {
        this.router.navigate(['auth/enregistrement']);
    }
}

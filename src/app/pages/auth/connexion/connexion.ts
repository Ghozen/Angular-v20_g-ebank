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
import { TokenService } from '@/shared/service/token.service';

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
    private tokenService = inject(TokenService);
    private messageService = inject(MessageService);

    loginForm!: FormGroup;

    ngOnInit() {
        // On garde le nom "email" pour le HTML, mais il servira de Login/Email
        this.loginForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(8)]]
        });
    }

    onLogin() {
        if (this.loginForm.valid) {
            this.tokenService.login(this.loginForm.value).subscribe({
                next: () => {
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Succès',
                        detail: 'Authentification réussie'
                    });
                    // Redirection vers le Dashboard (route /app)
                    setTimeout(() => this.router.navigate(['/app']), 600);
                },
                error: (err) => {
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Erreur',
                        detail: 'Identifiants invalides ou compte non activé'
                    });
                }
            });
        } else {
            this.loginForm.markAllAsTouched();
        }
    }

    navigateToRegister() {
        this.router.navigate(['auth/enregistrement']);
    }
}

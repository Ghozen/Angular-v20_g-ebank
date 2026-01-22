import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { environment } from '../../../../environments/environment';


@Component({
    selector: 'app-otp-verification',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, ButtonModule, InputTextModule, ToastModule],
    providers: [MessageService],
    templateUrl: './otp-verification.html',
    styleUrls: ['./otp-verification.scss']
})
export class OtpVerification implements OnInit {
    private fb = inject(FormBuilder);
    private http = inject(HttpClient);
    private router = inject(Router);
    private route = inject(ActivatedRoute);
    private messageService = inject(MessageService);

    otpForm!: FormGroup;
    userId!: number;

    ngOnInit() {
        // On récupère l'ID utilisateur passé dans l'URL après l'inscription
        this.userId = Number(this.route.snapshot.queryParamMap.get('userId'));

        this.otpForm = this.fb.group({
            code: ['', [Validators.required, Validators.minLength(6)]]
        });
    }

    onVerify() {
        if (this.otpForm.valid) {
            const payload = {
                userId: this.userId, // Récupéré de l'URL
                code: this.otpForm.value.code
            };

            this.http.post(`${environment.backend_url}/api/auth/verify-otp`, payload).subscribe({
                next: () => {
                    this.messageService.add({ severity: 'success', summary: 'Compte Activé', detail: 'Vous allez être redirigé vers la connexion.' });
                    // Redirection vers la page de connexion après 2 secondes
                    setTimeout(() => this.router.navigate(['/auth/connexion']), 2000);
                },
                error: () => {
                    this.messageService.add({ severity: 'error', summary: 'Échec', detail: 'Code invalide.' });
                }
            });
        }
    }
}

import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { SelectModule } from 'primeng/select';
import { FileUploadModule } from 'primeng/fileupload';
import { MessageService } from 'primeng/api';
import { AuthService } from '@/shared/service/auth.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-enregistrement',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        CardModule,
        InputTextModule,
        PasswordModule,
        ButtonModule,
        ToastModule,
        SelectModule,
        FileUploadModule
    ],
    providers: [MessageService],
    templateUrl: './enregistrement.html',
    styleUrl: './enregistrement.scss'
})
export class Enregistrement implements OnInit {
    registerForm!: FormGroup;
    loading: boolean = false;

    typePieces = [
        { label: 'Carte Nationale d\'Identité', value: 'CNI' },
        { label: 'Passeport International', value: 'PASSEPORT' },
        { label: 'Permis de Conduire', value: 'PERMIS' }
    ];
    private router = inject(Router);

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private messageService: MessageService
    ) {}

    get f() { return this.registerForm.controls; }

    ngOnInit(): void {
        this.registerForm = this.fb.group({
            firstName: ['', [Validators.required, Validators.maxLength(50)]],
            lastName: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            adresse: ['', Validators.required],
            telephone: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
            login: ['', Validators.required],
            password: ['', [Validators.required, Validators.minLength(6)]],
            typePieceIdentite: ['', Validators.required],
            numeroPieceIdentite: ['', Validators.required],
            photoUrl: ['']
        });
    }

    /**
     * Gestion professionnelle de la photo : Conversion en Base64
     */
    onPhotoUpload(event: any) {
        const file = event.files[0];
        if (file) {
            const reader = new FileReader();

            // Lecture du fichier et conversion en chaîne de caractères
            reader.readAsDataURL(file);

            reader.onload = () => {
                const base64String = reader.result as string;

                // Mise à jour du champ photoUrl avec le contenu réel de l'image
                this.registerForm.patchValue({ photoUrl: base64String });

                this.messageService.add({
                    severity: 'info',
                    summary: 'Photo prête',
                    detail: `L'image ${file.name} a été traitée avec succès.`
                });
            };

            reader.onerror = (error) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Erreur',
                    detail: 'Impossible de lire le fichier photo.'
                });
            };
        }
    }

    onSubmit(): void {
        if (this.registerForm.invalid) return;
        this.loading = true;

        this.authService.register(this.registerForm.value).subscribe({
            next: (res) => {
                this.loading = false;
                // res.data contient l'utilisateur sauvegardé avec son ID
                const userId = res.data.idUser;
                this.messageService.add({ severity: 'success', summary: 'Succès', detail: 'Compte crée avec succès, Code OTP envoyé !' });

                // Redirection vers la page OTP avec l'ID en paramètre
                setTimeout(() => {
                    this.router.navigate(['/auth/otp-verification'], { queryParams: { userId: userId } });
                }, 1500);
            },
            error: (err) => {
                this.loading = false;
                this.messageService.add({ severity: 'error', summary: 'Erreur', detail: err.error?.message });
            }
        });
    }
}

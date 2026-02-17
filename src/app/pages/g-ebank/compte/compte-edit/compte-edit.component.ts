import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

// PrimeNG
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { SelectButtonModule } from 'primeng/selectbutton'; // Remplaçant du Dropdown
import { ButtonModule } from 'primeng/button';
import { FloatLabelModule } from 'primeng/floatlabel';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';

@Component({
    selector: 'app-compte-edit',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        InputTextModule,
        InputNumberModule,
        SelectButtonModule,
        ButtonModule,
        FloatLabelModule,
        IconFieldModule,
        InputIconModule
    ],
    templateUrl: './compte-edit.component.html',
    styleUrl: './compte-edit.component.scss'
})
export class CompteEditComponent {
    private fb = inject(FormBuilder);

    @Output() onSave = new EventEmitter<any>();
    @Output() onCancel = new EventEmitter<void>();

    // Options visuelles pour le type de compte
    accountTypes = [
        { label: 'Courant', value: 'COURANT', icon: 'pi pi-wallet' },
        { label: 'Épargne', value: 'EPARGNE', icon: 'pi pi-percentage' },
        { label: 'Pro', value: 'BUSINESS', icon: 'pi pi-briefcase' }
    ];

    // Options pour la devise
    currencies = [
        { label: 'EUR', value: 'EUR' },
        { label: 'USD', value: 'USD' },
        { label: 'XOF', value: 'XOF' }
    ];

    accountForm: FormGroup = this.fb.group({
        numeroCompte: ['', [Validators.required, Validators.pattern('^[0-9A-Z]{10,20}$')]],
        typeCompte: ['COURANT', Validators.required],
        devise: ['EUR', Validators.required],
        soldeInitial: [0, [Validators.required, Validators.min(0)]]
    });

    submitForm() {
        if (this.accountForm.valid) {
            this.onSave.emit(this.accountForm.value);
        }
    }

    cancel() {
        this.onCancel.emit();
    }
}

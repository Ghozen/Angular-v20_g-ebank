import { Routes } from '@angular/router';
import { ClientComponent } from '@/pages/g-ebank/client-component/client-component';
import { AuditLogDisplayComponent } from '@/pages/g-ebank/audilt-log/audit-log-display/audit-log-display.component';
import { BeneficiaireDisplayComponent } from '@/pages/g-ebank/beneficiaire/beneficiaire-display/beneficiaire-display.component';
import { CompteDisplayComponent } from '@/pages/g-ebank/compte/compte-display/compte-display.component';
import { NotificationDisplayComponent } from '@/pages/g-ebank/notification/notification-display/notification-display.component';
import { OtpCodeDisplayComponent } from '@/pages/g-ebank/otpcode/otp-code-display/otp-code-display.component';
import { PasswordResetTokenDisplayComponent } from '@/pages/g-ebank/password-reset-token/password-reset-token-display/password-reset-token-display.component';
import { PdfStatementDisplayComponent } from '@/pages/g-ebank/pdf-statement/pdf-statement-display/pdf-statement-display.component';
import { RefreshTokenDisplayComponent } from '@/pages/g-ebank/refresh-token/refresh-token-display/refresh-token-display.component';
import { SystemParameterDisplayComponent } from '@/pages/g-ebank/system-parameter/system-parameter-display/system-parameter-display.component';
import { TransactionDisplayComponent } from '@/pages/g-ebank/transaction/transaction-display/transaction-display.component';
import { UtilisateurDisplayComponent } from '@/pages/g-ebank/utilisateur/utilisateur-display/utilisateur-display.component';
//import { authGuard } from '@/pages/auth/auth-guard';


export default [
    {path: 'client', component: ClientComponent},
    {path: 'audit', component: AuditLogDisplayComponent},
    {path: 'beneficiaire',component:BeneficiaireDisplayComponent},
    {path: 'compte', component: CompteDisplayComponent},
    {path: 'notification', component: NotificationDisplayComponent},
    {path: 'otp-code', component: OtpCodeDisplayComponent},
    {path: 'pass-word', component: PasswordResetTokenDisplayComponent},
    {path: 'pdf-statement', component: PdfStatementDisplayComponent},
    {path: 'refresh-token', component: RefreshTokenDisplayComponent},
    {path: 'system-parameter', component: SystemParameterDisplayComponent},
    {path: 'transaction', component: TransactionDisplayComponent},
    {path: 'utilisateur', component: UtilisateurDisplayComponent},
    { path: '**', redirectTo: '/notfound' }
] as Routes;

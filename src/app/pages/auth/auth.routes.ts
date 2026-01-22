import { Routes } from '@angular/router';
import { Access } from './access';
import { Login } from './login';
import { Error } from './error';
import { Connexion } from '@/pages/auth/connexion/connexion';
import { Enregistrement } from '@/pages/auth/enregistrement/enregistrement';
import { OtpVerification } from '@/pages/auth/otp-verification/otp-verification';

export default [
    { path: 'access', component: Access },
    { path: 'error', component: Error },
    { path: 'connexion', component: Connexion },
    { path: 'enregistrement', component: Enregistrement },
    {path: 'otp-verification', component: OtpVerification },
    { path: 'login', component: Login }
] as Routes;

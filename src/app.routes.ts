import { Routes } from '@angular/router';
import { AppLayout } from '@/layout/component/app.layout';
import { Dashboard } from '@/pages/dashboard/dashboard';
import { Landing } from '@/pages/landing/landing';
import { Notfound } from '@/pages/notfound/notfound';
import { BankingLanding } from '@/banking-landing/banking-landing';
import { authGuard } from '@/pages/auth/auth-guard';


export const appRoutes: Routes = [
   {
        path: '',
        component: BankingLanding
    },

    {
        path: 'auth',
        loadChildren: () => import('./app/pages/auth/auth.routes')
    },

    {
        path: 'app',
        component: AppLayout,
        canActivate: [authGuard], // Protection au niveau du parent pour plus de sécurité
        children: [
            { path: '', component: Dashboard },
            {
                path: 'mes-comptes',
                loadComponent: () => import('./app/pages/g-ebank/compte/compte-display/compte-display.component').then(m => m.CompteDisplayComponent)
            },
            { path: '', redirectTo: 'mes-comptes', pathMatch: 'full' },
            { path: 'uikit', loadChildren: () => import('@/pages/g-ebank/uikit.routes') },
            { path: 'pages', loadChildren: () => import('./app/pages/pages.routes') }
        ]
    },
    { path: '', redirectTo: '/auth/connexion', pathMatch: 'full' },
   // { path: 'landing', component: Landing },
   // { path: 'notfound', component: Notfound },
    //{ path: 'auth', loadChildren: () => import('./app/pages/auth/auth.routes') },
    { path: '**', redirectTo: '/notfound' },


];

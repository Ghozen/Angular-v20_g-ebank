import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { TokenService } from '@/shared/service/token.service';
import { MessageService } from 'primeng/api';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
    const tokenService = inject(TokenService);
    const messageService = inject(MessageService);

    return next(req).pipe(
        catchError((error: HttpErrorResponse) => {
            // Code 401 signifie que le token est expiré ou invalide
            if (error.status === 401) {
                // On affiche un message avant de rediriger
                messageService.add({
                    severity: 'warn',
                    summary: 'Session expirée',
                    detail: 'Votre session a expiré. Veuillez vous reconnecter.'
                });

                // On force la déconnexion (nettoyage localStorage + redirection)
                tokenService.logout();
            }

            return throwError(() => error);
        })
    );
};

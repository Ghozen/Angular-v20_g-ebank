import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { TokenService } from '@/shared/service/token.service';

export const authGuard: CanActivateFn = (route, state) => {
    const tokenService = inject(TokenService);
    const router = inject(Router);

    if (tokenService.isLoggedIn()) {
        return true;
    }

    // Correction de l'URL : connexion au lieu de conexxion
    router.navigate(['/auth/connexion']);
    return false;
};

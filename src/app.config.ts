import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { ApplicationConfig } from '@angular/core';
import { provideRouter, withEnabledBlockingInitialNavigation, withInMemoryScrolling } from '@angular/router';
import Lara from '@primeng/themes/lara';
import Nora from '@primeng/themes/nora';
import { providePrimeNG } from 'primeng/config';
import { appRoutes } from './app.routes';
import { definePreset } from '@primeng/themes';
import { MessageService } from 'primeng/api';
import { authInterceptor } from '@/shared/service/auth-interceptor';
import { errorInterceptor } from '@/shared/service/error-interceptor';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

/*
Les Thèmes Disponibles (Presets)

Dans cette version, vous avez accès à 3 pré-réglages principaux :

    Aura (@primeng/themes/aura) : Arrondi, moderne, aéré (votre actuel).

    Lara (@primeng/themes/lara) : Le standard PrimeNG, plus carré, professionnel.

    Nora (@primeng/themes/nora) : Minimaliste, typographie plus petite, haute densité.

(Note : Si votre projet utilise @primeuix/themes, remplacez @primeng par @primeuix dans les imports ci-dessous, mais le standard est souvent @primeng).
* */
const MyCustomTheme = definePreset(Lara, {
    semantic: {
        primary: {
            50: '{emerald.50}',
            100: '{emerald.100}',
            200: '{emerald.200}',
            300: '{emerald.300}',
            400: '{emerald.400}',
            500: '{emerald.500}',
            600: '{emerald.600}',
            700: '{emerald.700}',
            800: '{emerald.800}',
            900: '{emerald.900}',
            950: '{emerald.950}'
        }
    }
});
export const appConfig: ApplicationConfig = {
    providers: [
        MessageService,
        provideAnimationsAsync(),
        provideRouter(appRoutes, withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }), withEnabledBlockingInitialNavigation()),
        provideHttpClient(withInterceptors([
            authInterceptor, // ajoute le token aux rêquetes
            errorInterceptor , // Gère l'expiration du token
        ])),
         // Requis pour p-dialog et les effets visuels
        provideHttpClient(),  // Requis pour AccountService
        providePrimeNG({ theme: {
                preset: Nora,
                options: { darkModeSelector: '.app-dark' }
        } }),
         // Ajoutez ceci ici
    ]
};

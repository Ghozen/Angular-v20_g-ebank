import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AppMenuitem } from './app.menuitem';
import { RippleModule } from 'primeng/ripple'; // Import pour l'effet de vague sur le bouton

@Component({
    selector: 'app-menu',
    standalone: true,
    // Ajout de RippleModule pour l'effet visuel du bouton
    imports: [CommonModule, AppMenuitem, RouterModule, RippleModule],
    template: `
        <div class="menu-container">

            <ul class="layout-menu" [class.full-height-menu]="!isLogoVisible">
                @for (item of model; track i; let i = $index) {
                    <li app-menuitem @if(!item.separator) [item]="item" [index]="i" [root]="true"></li>
                    <li @if(item.separator) class="menu-separator"></li>
                }
            </ul>
        </div>
    `
})
export class AppMenu implements OnInit {
    model: MenuItem[] = [];
    isLogoVisible: boolean = true; // État initial: l'image est visible.

    ngOnInit() {
        this.model = [
            {
                label: 'HOME',
                items: [{ label: 'Dashboard', icon: 'pi pi-fw pi-home', routerLink: ['/'] }]
            },
            {
                label: 'BASES DE DONNÉES',
                items: [
                    {
                        label: 'Compte bancaire',
                        icon: 'pi pi-fw pi-globe',
                        routerLink: ['/uikit/compte']
                    },
                    {
                        label: 'Utilisateur',
                        icon: 'pi pi-user-plus',
                        routerLink: ['/uikit/utilisateur']
                    },
                    {
                        label: 'Bénéficiaires',
                        icon: 'pi pi-users ',
                        routerLink: ['/uikit/beneficiaire']
                    },
                    {
                        label: 'Notifications',
                        icon: 'pi pi-bell ',
                        routerLink: ['/uikit/notification']
                    },
                    {
                        label: 'OTP-code',
                        icon: 'pi pi-fw ',
                        routerLink: ['/uikit/otp-code']
                    },
                    {
                        label: 'Changer de mot de passe',
                        icon: 'pi pi-key ',
                        routerLink: ['/uikit/pass-word']
                    },
                    {
                        label: 'PDF statement',
                        icon: 'pi pi-file-pdf ',
                        routerLink: ['/uikit/pdf-statement']
                    },
                    {
                        label: 'Token',
                        icon: 'pi pi-fw ',
                        routerLink: ['/uikit/refresh-token']
                    },
                    {
                        label: 'Paramètre système',
                        icon: 'pi pi-cog ',
                        routerLink: ['/uikit/system-parameter']
                    }

                ]
            },
            {
                label: 'TRAITEMENT',
                icon: 'pi pi-fw pi-briefcase',
                routerLink: ['/pages'],
                items: [
                    {
                        label: 'Landing',
                        icon: 'pi pi-fw pi-globe',
                        routerLink: ['/landing']
                    },
                    {
                        label: 'Auth',
                        icon: 'pi pi-fw pi-user',
                        items: [
                            {
                                label: 'Login',
                                icon: 'pi pi-fw pi-sign-in',
                                routerLink: ['/auth/login']
                            },
                            {
                                label: 'Error',
                                icon: 'pi pi-fw pi-times-circle',
                                routerLink: ['/auth/error']
                            },
                            {
                                label: 'Access Denied',
                                icon: 'pi pi-fw pi-lock',
                                routerLink: ['/auth/access']
                            }
                        ]
                    },
                    {
                        label: 'Crud',
                        icon: 'pi pi-fw pi-pencil',
                        routerLink: ['/pages/crud']
                    },
                    {
                        label: 'Not Found',
                        icon: 'pi pi-fw pi-exclamation-circle',
                        routerLink: ['/pages/notfound']
                    },
                    {
                        label: 'Empty',
                        icon: 'pi pi-fw pi-circle-off',
                        routerLink: ['/pages/empty']
                    }
                ]
            }
        ];
    }

    // Nouvelle méthode pour basculer l'état du logo
    toggleLogoVisibility(event: Event) {
        this.isLogoVisible = !this.isLogoVisible;
        event.preventDefault(); // Empêche le clic de se propager ou de déclencher d'autres événements
    }
}

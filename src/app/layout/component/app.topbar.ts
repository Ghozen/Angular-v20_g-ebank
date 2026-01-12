import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StyleClassModule } from 'primeng/styleclass';
import { AppConfigurator } from './app.configurator';
import { LayoutService } from '../service/layout.service';

@Component({
    selector: 'app-topbar',
    standalone: true,
    imports: [RouterModule, CommonModule, StyleClassModule, AppConfigurator],
    template: ` <div class="layout-topbar">
        <div class="layout-topbar-logo-container">
            <button class="layout-menu-button layout-topbar-action" (click)="layoutService.onMenuToggle()">
                <i class="pi pi-bars"></i>
            </button>
            <a class="layout-topbar-logo" routerLink="/">
                <svg viewBox="0 0 54 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <!-- Cadre "puce électronique" -->
                    <rect
                        x="8"
                        y="7"
                        width="38"
                        height="26"
                        rx="5"
                        fill="none"
                        stroke="var(--primary-color)"
                        stroke-width="1.8"
                    />

                    <!-- Pins de la puce (haut / bas) -->
                    <line x1="14" y1="5" x2="14" y2="7" stroke="var(--primary-color)" stroke-width="1.4" stroke-linecap="round"/>
                    <line x1="21" y1="5" x2="21" y2="7" stroke="var(--primary-color)" stroke-width="1.4" stroke-linecap="round"/>
                    <line x1="28" y1="5" x2="28" y2="7" stroke="var(--primary-color)" stroke-width="1.4" stroke-linecap="round"/>
                    <line x1="35" y1="5" x2="35" y2="7" stroke="var(--primary-color)" stroke-width="1.4" stroke-linecap="round"/>
                    <line x1="42" y1="5" x2="42" y2="7" stroke="var(--primary-color)" stroke-width="1.4" stroke-linecap="round"/>

                    <line x1="14" y1="33" x2="14" y2="35" stroke="var(--primary-color)" stroke-width="1.4" stroke-linecap="round"/>
                    <line x1="21" y1="33" x2="21" y2="35" stroke="var(--primary-color)" stroke-width="1.4" stroke-linecap="round"/>
                    <line x1="28" y1="33" x2="28" y2="35" stroke="var(--primary-color)" stroke-width="1.4" stroke-linecap="round"/>
                    <line x1="35" y1="33" x2="35" y2="35" stroke="var(--primary-color)" stroke-width="1.4" stroke-linecap="round"/>
                    <line x1="42" y1="33" x2="42" y2="35" stroke="var(--primary-color)" stroke-width="1.4" stroke-linecap="round"/>

                    <!-- "g" stylisé au centre (coeur g-ebank) -->
                    <path
                        d="M23 14.5C19.9 14.5 17.3 17.1 17.3 20.5C17.3 23.9 19.9 26.5 23 26.5C25.8 26.5 28.1 24.9 28.7 22.5"
                        fill="none"
                        stroke="var(--primary-color)"
                        stroke-width="2.2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                    <path
                        d="M28.7 20.2H24.3"
                        fill="none"
                        stroke="var(--primary-color)"
                        stroke-width="2.2"
                        stroke-linecap="round"
                    />

                    <!-- Réseau / cloud / formation (3 nœuds reliés) -->
                    <circle cx="35.5" cy="14.5" r="1.7" fill="var(--primary-color)"/>
                    <circle cx="39.7" cy="18.2" r="1.3" fill="var(--primary-color)"/>
                    <circle cx="34.3" cy="20.5" r="1.3" fill="var(--primary-color)"/>

                    <line x1="36.7" y1="15.6" x2="38.7" y2="17.3" stroke="var(--primary-color)" stroke-width="1.2" stroke-linecap="round"/>
                    <line x1="34.6" y1="18.8" x2="35.1" y2="16.0" stroke="var(--primary-color)" stroke-width="1.2" stroke-linecap="round"/>
                </svg>

                <span>Ghoze-eBANK</span>
            </a>
        </div>

        <div class="layout-topbar-actions">
            <div class="layout-config-menu">
                <button type="button" class="layout-topbar-action" (click)="toggleDarkMode()">
                    <i [ngClass]="{ 'pi ': true, 'pi-moon': layoutService.isDarkTheme(), 'pi-sun': !layoutService.isDarkTheme() }"></i>
                </button>
                <div class="relative">
                    <button
                        class="layout-topbar-action layout-topbar-action-highlight"
                        pStyleClass="@next"
                        enterFromClass="hidden"
                        enterActiveClass="animate-scalein"
                        leaveToClass="hidden"
                        leaveActiveClass="animate-fadeout"
                        [hideOnOutsideClick]="true"
                    >
                        <i class="pi pi-palette"></i>
                    </button>
                    <app-configurator />
                </div>
            </div>

            <button class="layout-topbar-menu-button layout-topbar-action" pStyleClass="@next" enterFromClass="hidden" enterActiveClass="animate-scalein" leaveToClass="hidden" leaveActiveClass="animate-fadeout" [hideOnOutsideClick]="true">
                <i class="pi pi-ellipsis-v"></i>
            </button>

            <div class="layout-topbar-menu hidden lg:block">
                <div class="layout-topbar-menu-content">
                    <button type="button" class="layout-topbar-action">
                        <i class="pi pi-calendar"></i>
                        <span>Calendar</span>
                    </button>
                    <button type="button" class="layout-topbar-action">
                        <i class="pi pi-inbox"></i>
                        <span>Messages</span>
                    </button>
                    <button type="button" class="layout-topbar-action">
                        <i class="pi pi-user"></i>
                        <span>Profile</span>
                    </button>
                </div>
            </div>
        </div>
    </div>`
})
export class AppTopbar {
    items!: MenuItem[];

    constructor(public layoutService: LayoutService) {}

    toggleDarkMode() {
        this.layoutService.layoutConfig.update((state) => ({ ...state, darkTheme: !state.darkTheme }));
    }
}

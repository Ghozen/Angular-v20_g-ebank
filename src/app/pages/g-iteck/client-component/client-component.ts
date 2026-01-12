import { Component, OnInit } from '@angular/core';
import { Client } from '@/shared/model/Client';
import { InputText, InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { Button } from 'primeng/button';


@Component({
    selector: 'app-client-component',
    standalone: true,
    imports: [InputText, InputTextModule, FormsModule, Button],
    templateUrl: './client-component.html',
    styleUrl: './client-component.scss'
})
export class ClientComponent implements OnInit {
    client: Client = {};
    clientList: Client[] = [];
    ngOnInit(): void {}

    save() {
        if (this.client.nom) {
            this.clientList.push(this.client);
            this.client={}
        }
    }
}

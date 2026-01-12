import { Client } from '@/shared/model/Client';

export class Account {
    idAccount?: number;
    solde?:number;
    devise?:string;
    soldeInitial?:number;
    typeCompte?:string;
    categorie?:string;
    mandataire1?:string;

    idClient?:Client
}

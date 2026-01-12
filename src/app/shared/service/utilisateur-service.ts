import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Utilisateur } from '@/shared/model/Utilisateur';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UtilisateurService {
    env=environment;
    private httpClient=inject(HttpClient)

    public saveUtilisateur(user:Utilisateur): Observable<Utilisateur> {
        const urlSend = this.env.backend_url + '/user/save';
        return this.httpClient.post<Utilisateur>(urlSend, user);

    }

}

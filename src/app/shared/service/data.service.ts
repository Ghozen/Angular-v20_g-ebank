import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable} from 'rxjs';
import {environment} from 'src/environments/environment';

@Injectable({
    providedIn: 'root'
})
export class DataService<T,N> {
    env = environment;

    constructor(private httpClient: HttpClient) {
    };

    public data(req: T,endPoint:string): Observable<N> {
        if(endPoint.includes('http')){
            return this.dataFulUrl(req,endPoint)
        }
        return this.httpClient.post<N>(this.env.backend_url + '/'+endPoint, req)
    }
    public dataFulUrl(object: T,endPoint:string): Observable<N> {
        return this.httpClient.post<N>(endPoint, object)
    }
    public get(endPoint:string): Observable<N> {
        if(endPoint.includes('http')){
            return this.getFulUrl(endPoint)
        }
        return this.httpClient.get<N>(this.env.backend_url + '/'+endPoint)
    }
    public getFulUrl(endPoint:string): Observable<N> {
        return this.httpClient.get<N>(endPoint)
    }
    downloadReport(etat: any, endPoint: string): any {
        const options = {
            responseType: 'blob' as 'json', // Pour manipuler les données binaires (PDF, etc.)
            headers: { 'Content-Type': 'application/json' } // Optionnel, selon votre backend
        };
        // Envoyer les données dans le corps de la requête POST
        return this.httpClient.post(this.env.backend_url +'/'+ `${endPoint}`, etat, options);
    }
    downloadFullUrl( url: string): any {
        const options = {
            responseType: 'blob' as 'json', // Pour manipuler les données binaires (PDF, etc.)
            headers: { 'Content-Type': 'application/json' } // Optionnel, selon votre backend
        };
        // Envoyer les données dans le corps de la requête POST
        return this.httpClient.get(url, options);
    }

    downloadDocument(bulletin: any,endPoint: string): any {
        const options = {
            responseType: 'blob' as 'json', // Permet de traiter les données binaires
        };

     return this.httpClient.post(this.env.backend_url +'/'+ `${endPoint}`, bulletin, options);
    }


    private baseUrl = 'http://localhost:8000';

    generateBulletin(data: any) {
        return this.httpClient.post(`${this.baseUrl}/object`, data, {
            responseType: 'blob' // important pour récupérer un PDF
        });
    }

    // service Angular (extrait)
    generateBulletinAndOpen(bulletin: any,format:string) {
        const url = this.env.backend_url +'/report_pdf/object?generate=true&format='+format;

        this.httpClient.post(environment.backend_url+'/pdf/table', bulletin, { responseType: 'blob' }).subscribe({
            next: (blob) => {
                // blob est le PDF retourné par le backend
                const file = new Blob([blob], { type: 'application/pdf' });
                const fileURL = window.URL.createObjectURL(file);
                // Ouvre dans un nouvel onglet
                window.open(fileURL);
                // Optionnel : révoquer l'URL après un délai
                setTimeout(() => window.URL.revokeObjectURL(fileURL), 10000);
            },
            error: (err) => {
                console.error({ err: 'Erreur génération bulletin :' }, err);
            }
        });
    }


}

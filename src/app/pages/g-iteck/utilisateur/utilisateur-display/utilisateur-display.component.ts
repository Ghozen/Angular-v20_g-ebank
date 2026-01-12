import { Component, inject } from '@angular/core';
import { Utilisateur } from '@/shared/model/Utilisateur';
import { FloatLabel } from 'primeng/floatlabel';
import { Textarea } from 'primeng/textarea';
import { FormsModule } from '@angular/forms';
import { Button } from 'primeng/button';
import { UtilisateurService } from '@/shared/service/utilisateur-service';



@Component({
    selector: 'app-utilisateur-display',
    imports: [FloatLabel, Textarea, FormsModule, Button],
    templateUrl: './utilisateur-display.component.html',
    styleUrl: './utilisateur-display.component.scss'
})
export class UtilisateurDisplayComponent {

    title:string = " Edit Utilisateur";
    utilisateurService = inject(UtilisateurService);

    utilisateur: Utilisateur = {};

    saveUtilisateur() {
        this.utilisateurService.saveUtilisateur(this.utilisateur).subscribe(
            retour=>{
                alert("Utlisateur enregistré avec succès")
            },
            error=>{alert(JSON.stringify(error))}
        )

    }
}

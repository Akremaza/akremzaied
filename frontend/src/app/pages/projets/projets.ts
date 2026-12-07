import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProjetService } from '../../services/projet.service';
import { Projet } from '../../models/projet.model';
import { CrudPage } from '../crud-page';

@Component({
  selector: 'app-projets',
  imports: [FormsModule],
  templateUrl: './projets.html',
  styleUrl: './projets.css'
})
export class ProjetsComponent extends CrudPage<Projet> {
  protected readonly service = inject(ProjetService);
  protected readonly deleteMessage = 'Supprimer ce projet ?';

  readonly projets = this.items;

  protected empty(): Projet { return { sujet: '' }; }
}

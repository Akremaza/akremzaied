import { Component, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjetDetailleService } from '../../services/projet-detaille.service';
import { ProjetService } from '../../services/projet.service';
import { ProjetDetaille } from '../../models/projet-detaille.model';
import { Projet } from '../../models/projet.model';
import { CrudPage } from '../crud-page';

@Component({
  selector: 'app-projets-detailles',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './projets-detailles.html',
  styleUrl: './projets-detailles.css'
})
export class ProjetsDetaillesComponent extends CrudPage<ProjetDetaille> {
  protected readonly service = inject(ProjetDetailleService);
  protected readonly deleteMessage = 'Supprimer ce projet détaillé ?';
  private readonly projetService = inject(ProjetService);

  readonly projetsDetailles = this.items;
  readonly projets = signal<Projet[]>([]);
  readonly selectedProjetId = signal<number | null>(null);

  protected empty(): ProjetDetaille {
    return { description: '', technologie: '', coutProvisoire: 0, dateDebut: '' };
  }

  protected override payload(): ProjetDetaille {
    const id = this.selectedProjetId();
    return { ...this.current(), projet: id ? { id } : undefined };
  }

  override ngOnInit() { super.ngOnInit(); this.loadProjets(); }

  loadProjets() { this.projetService.getAll().subscribe(data => this.projets.set(data)); }

  override openAdd() {
    this.selectedProjetId.set(null);
    super.openAdd();
  }

  override edit(pd: ProjetDetaille) {
    this.selectedProjetId.set(pd.projet?.id ?? null);
    super.edit(pd);
  }
}

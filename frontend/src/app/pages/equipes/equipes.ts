import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EquipeService } from '../../services/equipe.service';
import { EntrepriseService } from '../../services/entreprise.service';
import { Equipe } from '../../models/equipe.model';
import { Entreprise } from '../../models/entreprise.model';
import { CrudPage } from '../crud-page';

@Component({
  selector: 'app-equipes',
  imports: [FormsModule],
  templateUrl: './equipes.html',
  styleUrl: './equipes.css'
})
export class EquipesComponent extends CrudPage<Equipe> {
  protected readonly service = inject(EquipeService);
  protected readonly deleteMessage = 'Supprimer cette équipe ?';
  private readonly entrepriseService = inject(EntrepriseService);

  readonly equipes = this.items;
  readonly entreprises = signal<Entreprise[]>([]);
  readonly selectedEntrepriseId = signal<number | null>(null);

  protected empty(): Equipe { return { nom: '', specialite: '' }; }

  protected override payload(): Equipe {
    const id = this.selectedEntrepriseId();
    return { ...this.current(), entreprise: id ? { id } : undefined };
  }

  override ngOnInit() { super.ngOnInit(); this.loadEntreprises(); }

  loadEntreprises() { this.entrepriseService.getAll().subscribe(data => this.entreprises.set(data)); }

  override openAdd() {
    this.selectedEntrepriseId.set(null);
    super.openAdd();
  }

  override edit(e: Equipe) {
    this.selectedEntrepriseId.set(e.entreprise?.id ?? null);
    super.edit(e);
  }
}

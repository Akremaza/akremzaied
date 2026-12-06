import { TestBed, ComponentFixture } from '@angular/core/testing';
import { of } from 'rxjs';
import { EquipesComponent } from './equipes';
import { EquipeService } from '../../services/equipe.service';
import { EntrepriseService } from '../../services/entreprise.service';
import { Equipe } from '../../models/equipe.model';

describe('EquipesComponent', () => {
  let fixture: ComponentFixture<EquipesComponent>;
  let component: EquipesComponent;
  let el: HTMLElement;
  const data: Equipe[] = [
    { id: 1, nom: 'Alpha', specialite: 'Backend', entreprise: { id: 7, nom: 'Esprit' } },
    { id: 2, nom: 'Beta', specialite: 'DevOps' },
  ];
  const service = {
    getAll: vi.fn(() => of(data)),
    add: vi.fn(() => of({})),
    update: vi.fn(() => of({})),
    delete: vi.fn(() => of(undefined)),
  };
  const entrepriseService = { getAll: vi.fn(() => of([{ id: 7, nom: 'Esprit', adresse: 'Tunis' }])) };

  beforeEach(async () => {
    vi.clearAllMocks();
    await TestBed.configureTestingModule({
      imports: [EquipesComponent],
      providers: [
        { provide: EquipeService, useValue: service },
        { provide: EntrepriseService, useValue: entrepriseService },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(EquipesComponent);
    component = fixture.componentInstance;
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('charge les équipes et les entreprises', () => {
    expect(service.getAll).toHaveBeenCalled();
    expect(entrepriseService.getAll).toHaveBeenCalled();
    const text = el.querySelector('tbody')?.textContent;
    expect(text).toContain('Alpha');
    expect(text).toContain('Esprit');
    expect(text).toContain('—');
  });

  it('affiche un message quand la liste est vide', () => {
    component.equipes.set([]);
    fixture.detectChanges();
    expect(el.querySelector('.empty')).toBeTruthy();
  });

  it('ajoute une équipe liée à une entreprise', () => {
    (el.querySelector('.page-header .btn-primary') as HTMLButtonElement).click();
    fixture.detectChanges();

    const nom = el.querySelector('#equipe-nom') as HTMLInputElement;
    nom.value = 'Gamma';
    nom.dispatchEvent(new Event('input'));
    const spec = el.querySelector('#equipe-specialite') as HTMLInputElement;
    spec.value = 'Front';
    spec.dispatchEvent(new Event('input'));
    const select = el.querySelector('#equipe-entreprise') as HTMLSelectElement;
    select.value = '7';
    select.dispatchEvent(new Event('change'));

    (el.querySelector('.form-actions .btn-primary') as HTMLButtonElement).click();
    expect(service.add).toHaveBeenCalledWith({ nom: 'Gamma', specialite: 'Front', entreprise: { id: 7 } });
    expect(component.showForm()).toBe(false);
  });

  it('ajoute une équipe sans entreprise', () => {
    component.openAdd();
    fixture.detectChanges();
    const select = el.querySelector('#equipe-entreprise') as HTMLSelectElement;
    select.value = '';
    select.dispatchEvent(new Event('change'));
    component.save();
    expect(service.add).toHaveBeenCalledWith({ nom: '', specialite: '', entreprise: undefined });
  });

  it('modifie une équipe (avec et sans entreprise)', () => {
    component.edit(data[0]);
    expect(component.selectedEntrepriseId()).toBe(7);
    component.save();
    expect(service.update).toHaveBeenCalledWith({ ...data[0], entreprise: { id: 7 } });

    component.edit(data[1]);
    expect(component.selectedEntrepriseId()).toBeNull();
  });

  it('annule le formulaire', () => {
    component.openAdd();
    fixture.detectChanges();
    (el.querySelector('.form-actions .btn-secondary') as HTMLButtonElement).click();
    expect(component.showForm()).toBe(false);
  });

  it('supprime seulement après confirmation', () => {
    const confirmSpy = vi.spyOn(globalThis, 'confirm').mockReturnValue(false);
    (el.querySelector('tbody .btn-danger') as HTMLButtonElement).click();
    expect(service.delete).not.toHaveBeenCalled();

    confirmSpy.mockReturnValue(true);
    component.delete(1);
    expect(service.delete).toHaveBeenCalledWith(1);
    confirmSpy.mockRestore();
  });
});

import { TestBed, ComponentFixture } from '@angular/core/testing';
import { of } from 'rxjs';
import { EntreprisesComponent } from './entreprises';
import { EntrepriseService } from '../../services/entreprise.service';
import { Entreprise } from '../../models/entreprise.model';

describe('EntreprisesComponent', () => {
  let fixture: ComponentFixture<EntreprisesComponent>;
  let component: EntreprisesComponent;
  let el: HTMLElement;
  const data: Entreprise[] = [{ id: 1, nom: 'Esprit', adresse: 'Tunis' }];
  const service = {
    getAll: vi.fn(() => of(data)),
    add: vi.fn(() => of({})),
    update: vi.fn(() => of({})),
    delete: vi.fn(() => of(undefined)),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    await TestBed.configureTestingModule({
      imports: [EntreprisesComponent],
      providers: [{ provide: EntrepriseService, useValue: service }],
    }).compileComponents();
    fixture = TestBed.createComponent(EntreprisesComponent);
    component = fixture.componentInstance;
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('charge et affiche les entreprises', () => {
    expect(service.getAll).toHaveBeenCalled();
    expect(el.querySelector('tbody')?.textContent).toContain('Esprit');
  });

  it('affiche un message quand la liste est vide', () => {
    component.entreprises.set([]);
    fixture.detectChanges();
    expect(el.querySelector('.empty')?.textContent).toContain('Aucune entreprise');
  });

  it('ajoute une entreprise via le formulaire', () => {
    (el.querySelector('.page-header .btn-primary') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(component.showForm()).toBe(true);
    expect(el.querySelector('label[for="entreprise-nom"]')).toBeTruthy();

    const nom = el.querySelector('#entreprise-nom') as HTMLInputElement;
    nom.value = 'Nouvelle';
    nom.dispatchEvent(new Event('input'));
    const adresse = el.querySelector('#entreprise-adresse') as HTMLInputElement;
    adresse.value = 'Sfax';
    adresse.dispatchEvent(new Event('input'));

    (el.querySelector('.form-actions .btn-primary') as HTMLButtonElement).click();
    expect(service.add).toHaveBeenCalledWith({ nom: 'Nouvelle', adresse: 'Sfax' });
    expect(component.showForm()).toBe(false);
  });

  it('modifie une entreprise existante', () => {
    (el.querySelector('tbody .btn-secondary') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(component.editMode()).toBe(true);
    component.save();
    expect(service.update).toHaveBeenCalledWith(data[0]);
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

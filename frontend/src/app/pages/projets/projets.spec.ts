import { TestBed, ComponentFixture } from '@angular/core/testing';
import { of } from 'rxjs';
import { ProjetsComponent } from './projets';
import { ProjetService } from '../../services/projet.service';
import { Projet } from '../../models/projet.model';

describe('ProjetsComponent', () => {
  let fixture: ComponentFixture<ProjetsComponent>;
  let component: ProjetsComponent;
  let el: HTMLElement;
  const data: Projet[] = [{ id: 1, sujet: 'DevOps' }];
  const service = {
    getAll: vi.fn(() => of(data)),
    add: vi.fn(() => of({})),
    update: vi.fn(() => of({})),
    delete: vi.fn(() => of(undefined)),
  };

  beforeEach(async () => {
    vi.clearAllMocks();
    await TestBed.configureTestingModule({
      imports: [ProjetsComponent],
      providers: [{ provide: ProjetService, useValue: service }],
    }).compileComponents();
    fixture = TestBed.createComponent(ProjetsComponent);
    component = fixture.componentInstance;
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('charge et affiche les projets', () => {
    expect(service.getAll).toHaveBeenCalled();
    expect(el.querySelector('tbody')?.textContent).toContain('DevOps');
  });

  it('affiche un message quand la liste est vide', () => {
    component.projets.set([]);
    fixture.detectChanges();
    expect(el.querySelector('.empty')?.textContent).toContain('Aucun projet');
  });

  it('ajoute un projet via le formulaire', () => {
    (el.querySelector('.page-header .btn-primary') as HTMLButtonElement).click();
    fixture.detectChanges();
    const sujet = el.querySelector('#projet-sujet') as HTMLInputElement;
    sujet.value = 'Kubernetes';
    sujet.dispatchEvent(new Event('input'));
    (el.querySelector('.form-actions .btn-primary') as HTMLButtonElement).click();
    expect(service.add).toHaveBeenCalledWith({ sujet: 'Kubernetes' });
    expect(component.showForm()).toBe(false);
  });

  it('modifie un projet existant', () => {
    (el.querySelector('tbody .btn-secondary') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(el.querySelector('.form-title')?.textContent).toContain('Modifier');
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

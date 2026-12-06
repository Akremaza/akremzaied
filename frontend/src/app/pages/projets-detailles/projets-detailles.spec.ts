import { TestBed, ComponentFixture } from '@angular/core/testing';
import { of } from 'rxjs';
import { ProjetsDetaillesComponent } from './projets-detailles';
import { ProjetDetailleService } from '../../services/projet-detaille.service';
import { ProjetService } from '../../services/projet.service';
import { ProjetDetaille } from '../../models/projet-detaille.model';

describe('ProjetsDetaillesComponent', () => {
  let fixture: ComponentFixture<ProjetsDetaillesComponent>;
  let component: ProjetsDetaillesComponent;
  let el: HTMLElement;
  const data: ProjetDetaille[] = [
    { id: 1, description: 'API', technologie: 'Java', coutProvisoire: 1500, dateDebut: '2026-01-01', projet: { id: 3 } },
    { id: 2, description: 'UI', technologie: 'Angular', coutProvisoire: 800, dateDebut: '2026-02-01' },
  ];
  const service = {
    getAll: vi.fn(() => of(data)),
    add: vi.fn(() => of({})),
    update: vi.fn(() => of({})),
    delete: vi.fn(() => of(undefined)),
  };
  const projetService = { getAll: vi.fn(() => of([{ id: 3, sujet: 'DevOps' }])) };

  beforeEach(async () => {
    vi.clearAllMocks();
    await TestBed.configureTestingModule({
      imports: [ProjetsDetaillesComponent],
      providers: [
        { provide: ProjetDetailleService, useValue: service },
        { provide: ProjetService, useValue: projetService },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(ProjetsDetaillesComponent);
    component = fixture.componentInstance;
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('charge les projets détaillés et les projets', () => {
    expect(service.getAll).toHaveBeenCalled();
    expect(projetService.getAll).toHaveBeenCalled();
    const text = el.querySelector('tbody')?.textContent;
    expect(text).toContain('API');
    expect(text).toContain('1,500');
  });

  it('affiche un message quand la liste est vide', () => {
    component.projetsDetailles.set([]);
    fixture.detectChanges();
    expect(el.querySelector('.empty')).toBeTruthy();
  });

  it('ajoute un projet détaillé lié à un projet', () => {
    (el.querySelector('.page-header .btn-primary') as HTMLButtonElement).click();
    fixture.detectChanges();

    const set = (id: string, value: string) => {
      const input = el.querySelector(id) as HTMLInputElement;
      input.value = value;
      input.dispatchEvent(new Event('input'));
    };
    set('#pd-description', 'Pipeline');
    set('#pd-technologie', 'Jenkins');
    set('#pd-coutProvisoire', '250');
    set('#pd-dateDebut', '2026-12-06');
    const select = el.querySelector('#pd-projet') as HTMLSelectElement;
    select.value = '3';
    select.dispatchEvent(new Event('change'));

    (el.querySelector('.form-actions .btn-primary') as HTMLButtonElement).click();
    expect(service.add).toHaveBeenCalledWith({
      description: 'Pipeline', technologie: 'Jenkins', coutProvisoire: 250,
      dateDebut: '2026-12-06', projet: { id: 3 },
    });
    expect(component.showForm()).toBe(false);
  });

  it('ajoute un projet détaillé sans projet', () => {
    component.openAdd();
    fixture.detectChanges();
    const select = el.querySelector('#pd-projet') as HTMLSelectElement;
    select.value = '';
    select.dispatchEvent(new Event('change'));
    component.save();
    expect(service.add).toHaveBeenCalledWith(expect.objectContaining({ projet: undefined }));
  });

  it('modifie un projet détaillé (avec et sans projet)', () => {
    component.edit(data[0]);
    expect(component.selectedProjetId()).toBe(3);
    component.save();
    expect(service.update).toHaveBeenCalledWith({ ...data[0], projet: { id: 3 } });

    component.edit(data[1]);
    expect(component.selectedProjetId()).toBeNull();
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

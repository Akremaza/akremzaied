import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { API_BASE_URL } from '../api.config';
import { EntrepriseService } from './entreprise.service';
import { EquipeService } from './equipe.service';
import { ProjetService } from './projet.service';
import { ProjetDetailleService } from './projet-detaille.service';

describe('Services HTTP', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  /** Appelle chaque méthode CRUD et vérifie l'URL et la méthode HTTP. */
  function checkCrud(service: any, resource: string, body: object) {
    const api = `${API_BASE_URL}/${resource}`;

    service.getAll().subscribe();
    http.expectOne({ method: 'GET', url: `${api}/all` }).flush([]);

    service.getById(1).subscribe();
    http.expectOne({ method: 'GET', url: `${api}/get/1` }).flush(body);

    service.add(body).subscribe();
    const add = http.expectOne({ method: 'POST', url: `${api}/add` });
    expect(add.request.body).toEqual(body);
    add.flush(body);

    service.update(body).subscribe();
    const upd = http.expectOne({ method: 'PUT', url: `${api}/update` });
    expect(upd.request.body).toEqual(body);
    upd.flush(body);

    service.delete(1).subscribe();
    http.expectOne({ method: 'DELETE', url: `${api}/delete/1` }).flush(null);
  }

  it('API_BASE_URL utilise l’hôte de la page et le port 8089', () => {
    expect(API_BASE_URL).toBe(`${location.protocol}//${location.hostname}:8089`);
  });

  it('EntrepriseService', () => {
    checkCrud(TestBed.inject(EntrepriseService), 'entreprise', { nom: 'A', adresse: 'B' });
  });

  it('ProjetService', () => {
    checkCrud(TestBed.inject(ProjetService), 'projet', { sujet: 'S' });
  });

  it('EquipeService + assignToEntreprise', () => {
    const service = TestBed.inject(EquipeService);
    checkCrud(service, 'equipe', { nom: 'E', specialite: 'Dev' });

    service.assignToEntreprise(2, 3).subscribe();
    http.expectOne({ method: 'PUT', url: `${API_BASE_URL}/equipe/assign-entreprise/2/3` }).flush({});
  });

  it('ProjetDetailleService + assignToProjet', () => {
    const service = TestBed.inject(ProjetDetailleService);
    checkCrud(service, 'projet-detaille', {
      description: 'D', technologie: 'T', coutProvisoire: 10, dateDebut: '2026-01-01',
    });

    service.assignToProjet(4, 5).subscribe();
    http.expectOne({ method: 'PUT', url: `${API_BASE_URL}/projet-detaille/assign-projet/4/5` }).flush({});
  });
});

import { Directive, OnInit, signal } from '@angular/core';
import { Observable } from 'rxjs';

/** Opérations communes à tous les services REST de l'application. */
export interface CrudService<T> {
  getAll(): Observable<T[]>;
  add(item: T): Observable<T>;
  update(item: T): Observable<T>;
  delete(id: number): Observable<void>;
}

/** Logique partagée par les pages : liste, formulaire d'ajout/modification, suppression. */
@Directive()
export abstract class CrudPage<T extends object> implements OnInit {
  protected abstract readonly service: CrudService<T>;
  protected abstract readonly deleteMessage: string;

  readonly items = signal<T[]>([]);
  readonly showForm = signal(false);
  readonly editMode = signal(false);
  readonly current = signal<T>(this.empty());

  /** Valeurs initiales du formulaire (appelée avant l'initialisation des champs de la sous-classe). */
  protected abstract empty(): T;

  /** Objet envoyé à l'API lors de l'enregistrement. */
  protected payload(): T { return this.current(); }

  ngOnInit() { this.load(); }

  load() { this.service.getAll().subscribe(data => this.items.set(data)); }

  openAdd() { this.openForm(this.empty(), false); }

  edit(item: T) { this.openForm({ ...item }, true); }

  save() {
    const item = this.payload();
    const obs = this.editMode() ? this.service.update(item) : this.service.add(item);
    obs.subscribe(() => { this.load(); this.cancel(); });
  }

  delete(id: number) {
    if (confirm(this.deleteMessage))
      this.service.delete(id).subscribe(() => this.load());
  }

  cancel() { this.showForm.set(false); }

  update(field: keyof T, value: string | number) {
    this.current.update(c => ({ ...c, [field]: value }));
  }

  private openForm(item: T, editMode: boolean) {
    this.current.set(item);
    this.editMode.set(editMode);
    this.showForm.set(true);
  }
}

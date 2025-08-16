import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Conge } from '../models/conge.model';

@Injectable({
  providedIn: 'root'
})
export class CongeService {
  private apiUrl = 'http://localhost:9090/api/conges'; // URL backend

  constructor(private http: HttpClient) {}

  // Méthodes existantes (à conserver)
  getAll(): Observable<Conge[]> {
    return this.http.get<Conge[]>(this.apiUrl);
  }
   getAllDemandes(): Observable<Conge[]> {
    return this.http.get<Conge[]>(this.apiUrl);
  }

  create(demande: Conge): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.apiUrl, demande, { headers });
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  update(id: number, demande: Conge): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, demande);
  }

  ajouterConge(formData: FormData): Observable<any> {
    return this.http.post(this.apiUrl, formData);
  }

  // Nouvelles méthodes à ajouter pour la gestion des demandes
  getDemandesEnAttente(): Observable<Conge[]> {
    return this.http.get<Conge[]>(`${this.apiUrl}/en-attente`);
  }

  validerDemande(id: number): Observable<Conge> {
    return this.http.patch<Conge>(`${this.apiUrl}/${id}/valider`, {});
  }

  refuserDemande(id: number, raison?: string): Observable<Conge> {
    return this.http.patch<Conge>(`${this.apiUrl}/${id}/refuser`, { raison });
  }

  getDemandesParEmploye(employeId: number): Observable<Conge[]> {
    return this.http.get<Conge[]>(`${this.apiUrl}/employe/${employeId}`);
  }

  getDemandesParStatut(statut: string): Observable<Conge[]> {
    return this.http.get<Conge[]>(`${this.apiUrl}/statut/${statut}`);
  }
 updateStatut(id: number, statut: string): Observable<Conge> {
  return this.http.put<Conge>(`${this.apiUrl}/update-statut/${id}`, { statut });
}
getStatistiques() {
  return this.http.get<{ total: number, validees: number, attente: number, refusees: number }>(
    `${this.apiUrl}/stats`
  );
}

}
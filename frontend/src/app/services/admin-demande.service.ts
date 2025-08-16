import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Conge } from '../models/conge.model';

@Injectable({
  providedIn: 'root'
})
export class AdminDemandeService {
  private baseUrl = 'http://localhost:9090/api/admin/demandes';

  constructor(private http: HttpClient) {}

  getAllDemandes(): Observable<Conge[]> {
    return this.http.get<Conge[]>(this.baseUrl);
  }

  validerDemande(id: number): Observable<Conge> {
    return this.http.put<Conge>(`${this.baseUrl}/${id}/valider`, null);
  }

  refuserDemande(id: number): Observable<Conge> {
    return this.http.put<Conge>(`${this.baseUrl}/${id}/refuser`, null);
  }
}

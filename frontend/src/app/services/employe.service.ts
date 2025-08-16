import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employe } from '../models/employe.model';


@Injectable({
  providedIn: 'root'
})
export class EmployeService {
  private baseUrl = 'http://localhost:9090/api/employes';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Employe[]> {
    return this.http.get<Employe[]>(this.baseUrl);
  }
    getAllEmployes(): Observable<Employe[]> {
    return this.http.get<Employe[]>(this.baseUrl);
  }

  getById(id: number): Observable<Employe> {
    return this.http.get<Employe>(`${this.baseUrl}/${id}`);
  }

  create(employe: Employe): Observable<Employe> {
    return this.http.post<Employe>(this.baseUrl, employe);
  }

  update(id: number, employe: Employe): Observable<Employe> {
    return this.http.put<Employe>(`${this.baseUrl}/${id}`, employe);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
  ajouterConge(formData: FormData): Observable<any> {
  return this.http.post(`${this.baseUrl}/conges`, formData);
}
}

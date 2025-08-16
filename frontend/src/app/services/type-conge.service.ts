import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TypeConge } from '../models/type-conge.model';

@Injectable({
  providedIn: 'root',
})
export class TypeCongeService {
  private apiUrl = 'http://localhost:9090/api/types-conge';

  constructor(private http: HttpClient) {}

  getAll(): Observable<TypeConge[]> {
    return this.http.get<TypeConge[]>(this.apiUrl);
  }

  add(typeConge: TypeConge): Observable<TypeConge> {
    return this.http.post<TypeConge>(this.apiUrl, typeConge);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

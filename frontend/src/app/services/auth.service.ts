import { Injectable } from '@angular/core'; 
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:9090/api/auth';
  private loggedIn = new BehaviorSubject<boolean>(this.hasRole());

  constructor(private http: HttpClient) {}

  login(credentials: { email: string; password: string }): Observable<any> {
  return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
    tap(response => {
      if (response && response.role) {
        localStorage.setItem('role', response.role);
        this.loggedIn.next(true);
      }
    })
  );
}


  register(user: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, user);
  }

  logout(): void {
    localStorage.removeItem('role');
    this.loggedIn.next(false);
  }

  isLoggedIn(): Observable<boolean> {
    return this.loggedIn.asObservable();
  }

   getRole(): string | null {
    return localStorage.getItem('role');
  }
  getUser() {
    throw new Error('Method not implemented.');
  }


  isAuthenticated(): boolean {
    return !!this.getRole();
  }

  private hasRole(): boolean {
    return !!localStorage.getItem('role');
  }
}

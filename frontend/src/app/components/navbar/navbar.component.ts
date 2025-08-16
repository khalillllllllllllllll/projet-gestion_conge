import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgIf } from '@angular/common'; 
@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgIf],
})
export class NavbarComponent {
  constructor(public auth: AuthService, private router: Router ,public authService: AuthService) {}

  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/login']); // redirige vers la page de connexion
  }

  isLoggedIn(): boolean {
    return this.auth.isAuthenticated();
  }

  getRole(): string | null {
    return this.auth.getRole();
  }
}


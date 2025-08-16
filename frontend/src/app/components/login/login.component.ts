import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule, NgIf } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NgIf],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
  if (!this.email || !this.password) {
    this.errorMessage = 'Veuillez remplir tous les champs';
    return;
  }

  this.auth.login({ email: this.email, password: this.password }).subscribe({
    next: (user) => {
      // user.role doit venir du backend
      const role = user.role;

      if (role === 'ADMIN') {
        this.router.navigate(['/admin']);
      } else if (role === 'EMPLOYE') {
        this.router.navigate(['/']);
      } else {
        this.router.navigate(['/']);
      }
    },
    error: () => {
      this.errorMessage = 'Email ou mot de passe incorrect';
    }
  });
  }}

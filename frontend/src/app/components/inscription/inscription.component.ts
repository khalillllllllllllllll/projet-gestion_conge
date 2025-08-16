import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './inscription.component.html',
  styleUrls: ['./inscription.component.css']
})
export class InscriptionComponent {
  nom = '';
  email = '';
  password = '';
  confirmPassword = '';
  errorMessage = '';
  successMessage = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
  this.errorMessage = '';
  this.successMessage = '';

  if (this.password !== this.confirmPassword) {
    this.errorMessage = "Les mots de passe ne correspondent pas.";
    return;
  }

  const user = {
    nom: this.nom,
    email: this.email,
    password: this.password
  };

  this.auth.register(user).subscribe({
  next: (res) => {
    console.log('✅ Inscription réussie :', res);
    this.successMessage = "Inscription réussie. Redirection...";
    setTimeout(() => this.router.navigate(['/login']), 2000);
  },
  error: (err) => {
    console.error('❌ Erreur à l’inscription :', err);
    if (err.status === 409) {
      this.errorMessage = "Email déjà utilisé !";
    } else if (err.error?.message) {
      this.errorMessage = err.error.message;
    } else {
      this.errorMessage = "Erreur serveur. Veuillez réessayer.";
    }
  }
});

}

}

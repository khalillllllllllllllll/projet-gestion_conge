import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // Import ajouté
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component'; 
import { FooterComponent } from '../footer/footer.component';

@Component({
  standalone: true, // Important pour le mode standalone
  imports: [
    CommonModule,
    RouterOutlet ,// Ajoutez ceci
    FooterComponent,
    NavbarComponent
  ],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css']
})
export class LayoutComponent {
  
}
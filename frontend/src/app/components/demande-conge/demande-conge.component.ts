import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CongeService } from '../../services/conge.service';
import { Conge } from '../../models/conge.model';
import { NgIf, NgFor } from '@angular/common';
@Component({
  selector: 'app-demande-conge',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './demande-conge.component.html',
  styleUrl: './demande-conge.component.css'
})
export class DemandeCongeComponent {
  demande = {
    idEmployer:'',
    type: '',
    dateDebut: '',
    dateFin: '',
    motif: '',
    statut: 'EN_ATTENTE',
  };

  selectedFile!: File;
  message: string = '';

  constructor(private congeService: CongeService) {}

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  onSubmit() {
    console.log('Demande envoyée :', this.demande);

    const formData = new FormData();
    formData.append('conge', new Blob([JSON.stringify(this.demande)], { type: 'application/json' }));

    if (this.selectedFile) {
      formData.append('file', this.selectedFile);
    }

    this.congeService.ajouterConge(formData).subscribe({
      next: () => {
        this.message = "✅ Demande envoyée avec succès !";
        alert(this.message);
      },
      error: err => {
        console.error('❌ Erreur', err);
        this.message = '❌ Erreur : ' + err.message;
        alert(this.message);
      }
    });
  }
}

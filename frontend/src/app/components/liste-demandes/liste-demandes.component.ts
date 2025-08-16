import { Component, OnInit } from '@angular/core';
import { CongeService } from '../../services/conge.service';
import { Conge } from '../../models/conge.model';
import { CommonModule } from '@angular/common';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-liste-demandes',
  templateUrl: './liste-demandes.component.html',
  styleUrls: ['./liste-demandes.component.css'],
  standalone: true,
  imports: [CommonModule, NgIf, NgFor],
})
export class ListeDemandesComponent implements OnInit {
  conges: Conge[] = [];
  message = '';

  constructor(private congeService: CongeService) {}

  ngOnInit(): void {
    this.getConges();
  }

  getConges(): void {
    this.congeService.getAll().subscribe({
      next: (data: Conge[]) => {
        this.conges = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des congés', err);
      }
    });
  }

  supprimerConge(id?: number): void {
    if (id === undefined) {
      console.error('ID de congé invalide');
      return;
    }
    if (confirm('Voulez-vous vraiment supprimer ce congé ?')) {
      this.congeService.delete(id).subscribe({
        next: () => {
          this.getConges(); // rafraîchir la liste
          this.message = 'Congé supprimé avec succès.';
        },
        error: (err) => {
          console.error('Erreur lors de la suppression', err);
        }
      });
    }
  }
}

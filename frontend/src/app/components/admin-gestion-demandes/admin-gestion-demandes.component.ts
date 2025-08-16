import { Component, OnInit } from '@angular/core';
import { CongeService } from '../../services/conge.service';
import { Conge } from '../../models/conge.model';

// Importer les modules nécessaires explicitement
import { CommonModule, DatePipe, NgForOf } from '@angular/common';

@Component({
  selector: 'app-admin-gestion-demandes',
  standalone: true,
  imports: [
    CommonModule,
    NgForOf,       // 👈 pour *ngFor
    DatePipe       // 👈 pour | date
  ],
  templateUrl: './admin-gestion-demandes.component.html',
  styleUrls: ['./admin-gestion-demandes.component.css']
})
export class AdminGestionDemandesComponent implements OnInit {
  demandes: Conge[] = [];

  constructor(private congeService: CongeService) {}

  ngOnInit(): void {
    this.chargerDemandes();
  }

  chargerDemandes(): void {
    this.congeService.getAllDemandes().subscribe({
      next: (data: Conge[]) => {
        this.demandes = data;
      },
      error: (err: Error) => {
        console.error('Erreur chargement demandes:', err);
      }
    });
  }

  validerDemande(demande: Conge): void {
    this.congeService.updateStatut(demande.id, 'VALIDÉ').subscribe({
      next: () => {
        demande.statut = 'VALIDÉ';
      },
      error: (err: Error) => {
        console.error('Erreur validation:', err);
      }
    });
  }

  refuserDemande(demande: Conge): void {
    this.congeService.updateStatut(demande.id, 'REFUSÉ').subscribe({
      next: () => {
        demande.statut = 'REFUSÉ';
      },
      error: (err: Error) => {
        console.error('Erreur refus:', err);
      }
    });
  }
}

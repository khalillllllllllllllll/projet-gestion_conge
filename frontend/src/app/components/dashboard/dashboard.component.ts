import { Component, OnInit } from '@angular/core';
import { CongeService } from '../../services/conge.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  stats = {
    total: 0,
    validees: 0,
    attente: 0,
    refusees: 0
  };

  constructor(private congeService: CongeService) {}

  ngOnInit(): void {
    this.congeService.getStatistiques().subscribe({
      next: (data) => {
        this.stats = data;
      },
      error: (err) => {
        console.error('Erreur chargement stats', err);
      }
    });
  }
}

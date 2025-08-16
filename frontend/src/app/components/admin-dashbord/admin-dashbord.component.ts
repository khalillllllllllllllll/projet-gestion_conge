import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CongeService } from '../../services/conge.service';
import { EmployeService } from '../../services/employe.service';
import { Conge } from '../../models/conge.model';
import { Employe } from '../../models/employe.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashbord.component.html',
  styleUrls: ['./admin-dashbord.component.css']
})
export class AdminDashboardComponent implements OnInit {
  conges: Conge[] = [];
  employes: Employe[] = [];
  totalDemandes: number = 0;
  totalEmployes: number = 0;

  constructor(
    private congeService: CongeService,
    private employeService: EmployeService
  ) {}

  ngOnInit(): void {
    this.congeService.getAll().subscribe((data: Conge[]) => {
      this.conges = data;
      this.totalDemandes = data.length;
    });

    this.employeService.getAll().subscribe((data: Employe[]) => {
      this.employes = data;
      this.totalEmployes = data.length;
    });
  }
}

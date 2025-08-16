import { Component, OnInit } from '@angular/core';
import { EmployeService } from '../../services/employe.service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-liste-employes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './liste-employes.component.html'
})
export class ListeEmployesComponent implements OnInit {
  employes: any[] = [];
  
  constructor(private employeService: EmployeService) {}

  ngOnInit(): void {
    this.employeService.getAllEmployes().subscribe(data => this.employes = data);
  }
}


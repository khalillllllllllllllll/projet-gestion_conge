import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TypeCongeService } from '../../services/type-conge.service';
import { TypeConge } from '../../models/type-conge.model';

@Component({
  selector: 'app-gestion-type-conge',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gestion-type-conge.component.html',
  styleUrls: ['./gestion-type-conge.component.css']
})
export class GestionTypeCongeComponent implements OnInit {
  typesConge: TypeConge[] = [];
  nouveauType: TypeConge = { nom: '' };

  constructor(private typeCongeService: TypeCongeService) {}

  ngOnInit(): void {
    this.getTypesConge();
  }

  getTypesConge(): void {
    this.typeCongeService.getAll().subscribe(data => {
      this.typesConge = data;
    });
  }

  ajouterType(): void {
    if (!this.nouveauType.nom.trim()) return;
    this.typeCongeService.add(this.nouveauType).subscribe(() => {
      this.nouveauType.nom = '';
      this.getTypesConge();
    });
  }

  supprimerType(id: number): void {
    this.typeCongeService.delete(id).subscribe(() => {
      this.getTypesConge();
    });
  }
}

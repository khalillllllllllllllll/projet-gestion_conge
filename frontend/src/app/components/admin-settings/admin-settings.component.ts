import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-admin-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-settings.component.html',
  styleUrls: ['./admin-settings.component.css']
})
export class AdminSettingsComponent {
  typesConge: string[] = ['Congé annuel', 'Congé maladie'];
  joursParAn: { [key: string]: number } = {
    'Congé annuel': 30,
    'Congé maladie': 15,
  };

  newType: string = '';
  newJours: number = 0;

  ajouterType() {
    if (this.newType && this.newJours > 0) {
      this.typesConge.push(this.newType);
      this.joursParAn[this.newType] = this.newJours;
      this.newType = '';
      this.newJours = 0;
    }
  }

  supprimerType(type: string) {
    this.typesConge = this.typesConge.filter(t => t !== type);
    delete this.joursParAn[type];
  }
}


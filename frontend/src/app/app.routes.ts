import { Routes } from '@angular/router';

import { LayoutComponent } from './components/layout/layout.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { DemandeCongeComponent } from './components/demande-conge/demande-conge.component';
import { ListeDemandesComponent } from './components/liste-demandes/liste-demandes.component';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';

// Admin components
import { AdminComponent } from './components/admin/admin.component'; 
import { AdminDashboardComponent } from './components/admin-dashbord/admin-dashbord.component';
import { AdminSettingsComponent } from './components/admin-settings/admin-settings.component';
import { GestionTypeCongeComponent } from './components/gestion-type-conge/gestion-type-conge.component';
import { AdminGestionDemandesComponent } from './components/admin-gestion-demandes/admin-gestion-demandes.component';

export const appRoutes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: DashboardComponent },
      { path: 'demande-conge', component: DemandeCongeComponent },
      { path: 'liste-demandes', component: ListeDemandesComponent },
    ],
  },

  

  {
    path: 'login',
    loadComponent: () =>
      import('./components/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'inscrire',
    loadComponent: () =>
      import('./components/inscription/inscription.component').then((m) => m.InscriptionComponent),
  },
  // ✅ Route parent admin (elle contient le menu et <router-outlet>)
  {
    path: 'admin',
    component: AdminComponent,
    children: [
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'settings', component: AdminSettingsComponent },
      { path: 'types-conge', component: GestionTypeCongeComponent },
      { path: 'gestion-demande', component: AdminGestionDemandesComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }, // redirige vers dashboard si /admin
    ],
  },

  { path: '**', component: PageNotFoundComponent },
];

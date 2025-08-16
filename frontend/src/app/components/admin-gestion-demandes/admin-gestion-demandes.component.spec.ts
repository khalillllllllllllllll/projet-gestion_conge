import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminGestionDemandesComponent } from './admin-gestion-demandes.component';

describe('AdminGestionDemandesComponent', () => {
  let component: AdminGestionDemandesComponent;
  let fixture: ComponentFixture<AdminGestionDemandesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminGestionDemandesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminGestionDemandesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

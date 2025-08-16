import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CalendrierCongesComponent } from './calendrier-conges.component';

describe('CalendrierCongesComponent', () => {
  let component: CalendrierCongesComponent;
  let fixture: ComponentFixture<CalendrierCongesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CalendrierCongesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CalendrierCongesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

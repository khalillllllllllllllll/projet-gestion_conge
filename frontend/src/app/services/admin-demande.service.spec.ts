import { TestBed } from '@angular/core/testing';

import { AdminDemandeService } from './admin-demande.service';

describe('AdminDemandeService', () => {
  let service: AdminDemandeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdminDemandeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

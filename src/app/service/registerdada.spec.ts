import { TestBed } from '@angular/core/testing';

import { Registerdada } from './registerdada';

describe('Registerdada', () => {
  let service: Registerdada;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Registerdada);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

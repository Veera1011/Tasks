import { TestBed } from '@angular/core/testing';

import { Expensetracker } from './expensetracker';

describe('Expensetracker', () => {
  let service: Expensetracker;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Expensetracker);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

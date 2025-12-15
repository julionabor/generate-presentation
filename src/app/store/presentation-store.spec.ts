import { TestBed } from '@angular/core/testing';

import { PresentationStore } from './presentation-store';

describe('PresentationStore', () => {
  let service: PresentationStore;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PresentationStore);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

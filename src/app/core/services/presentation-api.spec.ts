import { TestBed } from '@angular/core/testing';

import { PresentationApi } from './presentation-api';

describe('PresentationApi', () => {
  let service: PresentationApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PresentationApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

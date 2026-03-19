import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightsResults } from './flights-results';

describe('FlightsResults', () => {
  let component: FlightsResults;
  let fixture: ComponentFixture<FlightsResults>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlightsResults]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlightsResults);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

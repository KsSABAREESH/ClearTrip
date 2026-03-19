import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightDetailsPanel } from './flight-details-panel';

describe('FlightDetailsPanel', () => {
  let component: FlightDetailsPanel;
  let fixture: ComponentFixture<FlightDetailsPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlightDetailsPanel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlightDetailsPanel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

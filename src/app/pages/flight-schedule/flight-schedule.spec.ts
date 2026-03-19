import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightSchedule } from './flight-schedule';

describe('FlightSchedule', () => {
  let component: FlightSchedule;
  let fixture: ComponentFixture<FlightSchedule>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlightSchedule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlightSchedule);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

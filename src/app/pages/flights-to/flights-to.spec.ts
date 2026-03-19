import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightsTo } from './flights-to';

describe('FlightsTo', () => {
  let component: FlightsTo;
  let fixture: ComponentFixture<FlightsTo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlightsTo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlightsTo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

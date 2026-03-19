import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlightsFrom } from './flights-from';

describe('FlightsFrom', () => {
  let component: FlightsFrom;
  let fixture: ComponentFixture<FlightsFrom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlightsFrom]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlightsFrom);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

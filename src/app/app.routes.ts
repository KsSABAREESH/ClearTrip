import { Routes } from '@angular/router';
import { LandingPage } from './features/landing-page/landing-page';
import { FlightsResults } from './pages/flights-results/flights-results';
import { FlightSchedule } from './pages/flight-schedule/flight-schedule';
import { FlightsFrom } from './pages/flights-from/flights-from';
import { FlightsTo } from './pages/flights-to/flights-to';

export const routes: Routes = [
  {
    path: '',
    component: LandingPage,
  },
  {
    path: 'flights/results',
    component: FlightsResults,
  },
  {
    path: 'flight-schedule/flights-from/:city',
    component: FlightsFrom,
  },
  {
    path: 'flight-schedule/flights-to/:city',
    component: FlightsTo,
  },
  {
    path: 'flight-schedule/:route',
    component: FlightSchedule,
  },
];

import { Component, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FlightService } from '../../services/flight-service';
import { Flight } from '../../models/flight';
import { CommonModule } from '@angular/common';
import { NavBar } from '../../common/nav-bar/nav-bar';
import { FlightCard } from '../../shared/components/flight-card/flight-card';
import { FlightFilters } from '../../shared/components/flight-filters/flight-filters';
import { FlightDetailsPanel } from '../../shared/components/flight-details-panel/flight-details-panel';

@Component({
  selector: 'app-flight-schedule',
  imports: [CommonModule, NavBar, FlightCard, FlightFilters, FlightDetailsPanel],
  templateUrl: './flight-schedule.html',
  styleUrl: './flight-schedule.css',
})
export class FlightSchedule {
  @ViewChild(FlightFilters) filtersComponent!: FlightFilters;

  flights: Flight[] = [];
  scheduleFlights: Flight[] = [];
  filteredFlights: Flight[] = [];

  fromCity = '';
  toCity = '';

  selectedFlight: Flight | null = null;

  constructor(private route: ActivatedRoute, private flightService: FlightService) {}

  ngOnInit() {
    const routeParam = this.route.snapshot.paramMap.get('route');

    if (routeParam) {
      const cleaned = routeParam.replace('-flights', '');
      const parts = cleaned.split('-');

      this.fromCity = parts[0].toLowerCase();
      this.toCity = parts[1].toLowerCase();
    }

    this.flightService.getFlights().subscribe((data) => {
      this.flights = data;

      this.scheduleFlights = this.flights.filter(
        (flight) =>
          flight.from.city.toLowerCase() === this.fromCity &&
          flight.to.city.toLowerCase() === this.toCity
      );

      this.filteredFlights = [...this.scheduleFlights];
    });
  }

  handleFilteredFlights(flights: Flight[]) {
    this.filteredFlights = flights;
  }

  resetFilters() {
    this.filteredFlights = [...this.scheduleFlights];

    if (this.filtersComponent) {
      this.filtersComponent.resetAllFilters();
    }
  }

  openFlightDetails(id: string) {
    this.flightService.getFlightById(id).subscribe((flight) => {
      this.selectedFlight = flight;
    });
  }

  closeFlightDetails() {
    this.selectedFlight = null;
    document.body.style.overflow = 'auto';
  }
}

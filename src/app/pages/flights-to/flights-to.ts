import { Component, OnInit, viewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FlightService } from '../../services/flight-service';
import { Flight } from '../../models/flight';
import { CommonModule } from '@angular/common';
import { NavBar } from '../../common/nav-bar/nav-bar';
import { FlightCard } from '../../shared/components/flight-card/flight-card';
import { FlightFilters } from '../../shared/components/flight-filters/flight-filters';
import { ViewChild } from '@angular/core';
import { FlightDetailsPanel } from '../../shared/components/flight-details-panel/flight-details-panel';

@Component({
  selector: 'app-flights-to',
  imports: [CommonModule, NavBar, FlightCard, FlightFilters, FlightDetailsPanel],
  templateUrl: './flights-to.html',
  styleUrl: './flights-to.css',
})
export class FlightsTo implements OnInit {
  @ViewChild(FlightFilters) filtersComponent!: FlightFilters;

  flights: Flight[] = [];
  flightsToCity: Flight[] = [];
  filteredFlights: Flight[] = [];

  city = '';

  selectedFlight: Flight | null = null;

  constructor(private route: ActivatedRoute, private flightService: FlightService) {}

  ngOnInit() {
    this.city = (this.route.snapshot.paramMap.get('city') || '').toLowerCase();

    this.flightService.getFlights().subscribe((data) => {
      this.flights = data;

      this.flightsToCity = this.flights.filter(
        (flight) => flight.to.city.toLowerCase() === this.city
      );

      this.filteredFlights = [...this.flightsToCity];
    });
  }

  handleFilteredFlights(flights: Flight[]) {
    this.filteredFlights = flights;
  }

  resetFilters() {
    this.filteredFlights = [...this.flightsToCity];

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

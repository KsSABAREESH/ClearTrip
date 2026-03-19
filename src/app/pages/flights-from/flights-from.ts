import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FlightService } from '../../services/flight-service';
import { Flight } from '../../models/flight';
import { CommonModule } from '@angular/common';
import { NavBar } from '../../common/nav-bar/nav-bar';
import { FlightCard } from '../../shared/components/flight-card/flight-card';
import { FlightFilters } from '../../shared/components/flight-filters/flight-filters';
import { FlightDetailsPanel } from '../../shared/components/flight-details-panel/flight-details-panel';

@Component({
  selector: 'app-flights-from',
  imports: [CommonModule, NavBar, FlightCard, FlightFilters, FlightDetailsPanel],
  templateUrl: './flights-from.html',
  styleUrl: './flights-from.css',
})
export class FlightsFrom implements OnInit {
  @ViewChild(FlightFilters) filtersComponent!: FlightFilters;

  flights: Flight[] = [];
  flightsFromCity: Flight[] = [];
  filteredFlights: Flight[] = [];

  city = '';

  selectedFlight: Flight | null = null;

  constructor(private route: ActivatedRoute, private flightService: FlightService) {}

  ngOnInit() {
    this.city = (this.route.snapshot.paramMap.get('city') || '').toLowerCase();

    this.flightService.getFlights().subscribe((data) => {
      this.flights = data;

      this.flightsFromCity = this.flights.filter(
        (flight) => flight.from.city.toLowerCase() === this.city
      );

      this.filteredFlights = [...this.flightsFromCity];
    });
  }

  handleFilteredFlights(flights: Flight[]) {
    this.filteredFlights = flights;
  }

  resetFilters() {
    this.filteredFlights = [...this.flightsFromCity];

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

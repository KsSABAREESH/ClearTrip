import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Flight } from '../../../models/flight';
import { Output, EventEmitter } from '@angular/core';
import airlines from '../../../../assets/airlines.json'

@Component({
  selector: 'app-flight-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './flight-card.html',
  styleUrl: './flight-card.css',
})
export class FlightCard {
  @Input() flight!: Flight;
  @Output() flightDetails = new EventEmitter<string>();


  airlineLogos: Record<string, string> = airlines;

  getAirlineLogo(): string {
    return this.airlineLogos[this.flight.airline] || 'assets/default.svg';
  }

  getDepartureTime() {
    return new Date(this.flight.departureTime).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  }

  getArrivalTime() {
    return new Date(this.flight.arrivalTime).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  }

  getDuration() {
    const duration = this.flight.duration;

    const hours = duration.match(/(\d+)H/)?.[1] || 0;
    const minutes = duration.match(/(\d+)M/)?.[1] || 0;

    return `${hours}h ${minutes}m`;
  }

  getStopsText() {
    return this.flight.stops === 0 ? 'Non-stop' : `${this.flight.stops} stop`;
  }

  showDetails() {
    this.flightDetails.emit(this.flight.id);
  }
}

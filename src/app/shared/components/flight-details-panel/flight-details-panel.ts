import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Flight } from '../../../models/flight';
import airlines from '../../../../assets/airlines.json';

@Component({
  selector: 'app-flight-details-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './flight-details-panel.html',
  styleUrl: './flight-details-panel.css',
})
export class FlightDetailsPanel {
  @Input() flight!: Flight;
  @Output() close = new EventEmitter<void>();

  airlineLogos: Record<string, string> = airlines;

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
    return this.flight.stops === 0 ? 'non-stop' : `${this.flight.stops} stop`;
  }

  getFlightDate() {
    return new Date(this.flight.departureTime).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  }

  getAirlineLogo(): string {
    return this.airlineLogos[this.flight.airline] || 'assets/default.svg';
  }
}

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Flight } from '../../../models/flight';

@Component({
  selector: 'app-flight-filters',
  imports: [CommonModule, RouterLink],
  templateUrl: './flight-filters.html',
  styleUrl: './flight-filters.css',
})
export class FlightFilters {
  @Input() flights: Flight[] = [];
  @Input() origin: string = '';
  @Input() destination: string = '';

  @Output() filtersChanged = new EventEmitter<Flight[]>();

  

  selectedStops: number[] = [];
  selectedAirlines: string[] = [];
  selectedDepartureRanges: string[] = [];
  selectedArrivalRanges: string[] = [];

  airlineFilters: { code: string; name: string }[] = [];

  timeRanges = [
    { key: 'early', label: 'Early morning', display: '12 AM - 8 AM', start: 0, end: 8 },
    { key: 'morning', label: 'Morning', display: '8 AM - 12 PM', start: 8, end: 12 },
    { key: 'afternoon', label: 'Afternoon', display: '12 PM - 4 PM', start: 12, end: 16 },
    { key: 'evening', label: 'Evening', display: '4 PM - 8 PM', start: 16, end: 20 },
    { key: 'night', label: 'Night', display: '8 PM - 12 AM', start: 20, end: 24 },
  ];

  ngOnChanges() {
    this.buildAirlineFilters();
  }

  buildAirlineFilters() {
    const map = new Map<string, string>();

    this.flights.forEach((flight) => {
      map.set(flight.airlineCode, flight.airline);
    });

    this.airlineFilters = Array.from(map.entries()).map(([code, name]) => ({
      code,
      name,
    }));
  }

  toggleStops(stop: number, event: any) {
    if (event.target.checked) {
      this.selectedStops.push(stop);
    } else {
      this.selectedStops = this.selectedStops.filter((s) => s !== stop);
    }
    this.applyFilters();
  }

  toggleAirline(code: string, event: any) {
    if (event.target.checked) {
      this.selectedAirlines.push(code);
    } else {
      this.selectedAirlines = this.selectedAirlines.filter((a) => a !== code);
    }
    this.applyFilters();
  }

  toggleDepartureRange(range: string, event: any) {
    if (event.target.checked) {
      this.selectedDepartureRanges.push(range);
    } else {
      this.selectedDepartureRanges = this.selectedDepartureRanges.filter((r) => r !== range);
    }
    this.applyFilters();
  }

  toggleArrivalRange(range: string, event: any) {
    if (event.target.checked) {
      this.selectedArrivalRanges.push(range);
    } else {
      this.selectedArrivalRanges = this.selectedArrivalRanges.filter((r) => r !== range);
    }
    this.applyFilters();
  }

  clearStops() {
    this.selectedStops = [];
    this.applyFilters();
  }

  clearAirlines() {
    this.selectedAirlines = [];
    this.applyFilters();
  }

  clearTimings() {
    this.selectedDepartureRanges = [];
    this.selectedArrivalRanges = [];
    this.applyFilters();
  }

  applyFilters() {
    const filtered = this.flights.filter((flight) => {
      const airlineMatch =
        this.selectedAirlines.length === 0 || this.selectedAirlines.includes(flight.airlineCode);

      const stopMatch =
        this.selectedStops.length === 0 || this.selectedStops.includes(flight.stops);

      const depHour = new Date(flight.departureTime).getHours();
      const arrHour = new Date(flight.arrivalTime).getHours();

      const depRange = this.getRange(depHour);
      const arrRange = this.getRange(arrHour);

      const depMatch =
        this.selectedDepartureRanges.length === 0 ||
        this.selectedDepartureRanges.includes(depRange);

      const arrMatch =
        this.selectedArrivalRanges.length === 0 || this.selectedArrivalRanges.includes(arrRange);

      return airlineMatch && stopMatch && depMatch && arrMatch;
    });

    this.filtersChanged.emit(filtered);
  }

  

  getRange(hour: number): string {
    const range = this.timeRanges.find((r) => hour >= r.start && hour < r.end);
    return range ? range.key : '';
  }

  resetAllFilters() {
    this.selectedStops = [];
    this.selectedAirlines = [];
    this.selectedDepartureRanges = [];
    this.selectedArrivalRanges = [];

    this.applyFilters();
  }
}

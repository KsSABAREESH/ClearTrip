import { Component, ViewChild } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FlightService } from '../../services/flight-service';
import { Flight } from '../../models/flight';
import { CommonModule } from '@angular/common';
import { NavBar } from '../../common/nav-bar/nav-bar';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FlightCard } from '../../shared/components/flight-card/flight-card';
import { FlightFilters } from '../../shared/components/flight-filters/flight-filters';
import { FlightDetailsPanel } from '../../shared/components/flight-details-panel/flight-details-panel';

@Component({
  selector: 'app-flights-results',
  imports: [CommonModule, NavBar, FormsModule, FlightCard, FlightFilters, FlightDetailsPanel],
  templateUrl: './flights-results.html',
  styleUrl: './flights-results.css',
})
export class FlightsResults {
  @ViewChild(FlightFilters) filtersComponent!: FlightFilters;

  constructor(
    private route: ActivatedRoute,
    private flightService: FlightService,
    private router: Router
  ) {}

  flights: Flight[] = [];

  searchResults: Flight[] = [];

  suggestedFlights: Flight[] = [];
  searchData: any;

  searchForm = {
    tripType: 'oneway',

    fromCode: '',
    toCode: '',

    origin: '',
    destination: '',

    depart_date: '',
    return_date: '',

    adults: 1,
    children: 0,
    infants: 0,

    class: 'Economy',
  };

  filteredFlights: Flight[] = [];

  selectedStops: number[] = [];
  selectedAirlines: string[] = [];

  airlineFilters: { code: string; name: string }[] = [];
  selectedDepartureRanges: string[] = [];
  selectedArrivalRanges: string[] = [];
  selectedFlight: Flight | null = null;

  timeRanges = [
    { key: 'early', label: 'Early morning', display: '12 AM - 8 AM', start: 0, end: 8 },
    { key: 'morning', label: 'Morning', display: '8 AM - 12 PM', start: 8, end: 12 },
    { key: 'afternoon', label: 'Afternoon', display: '12 PM - 4 PM', start: 12, end: 16 },
    { key: 'evening', label: 'Evening', display: '4 PM - 8 PM', start: 16, end: 20 },
    { key: 'night', label: 'Night', display: '8 PM - 12 AM', start: 20, end: 24 },
  ];

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.searchData = params;

      const from = params['from'];
      const to = params['to'];
      const departDate = params['depart_date'];

      this.searchForm = {
        tripType: params['rnd_one'] === 'R' ? 'round' : 'oneway',
        fromCode: params['from'],
        toCode: params['to'],
        origin: params['origin'],
        destination: params['destination'],
        depart_date: params['depart_date'],
        return_date: params['return_date'],
        adults: Number(params['adults']),
        children: Number(params['childs']),
        infants: Number(params['infants']),
        class: params['class'],
      };

      this.loadFlights(from, to, departDate);
    });
  }

  

  loadFlights(from: string, to: string, departDate: string) {
    this.flightService.getFlights().subscribe((data) => {
      this.flights = data;

      console.log('All Flights:', this.flights);

      this.filterFlights(from, to, departDate);
    });
  }

  convertDate(date: string): string {
    const [d, m, y] = date.split('/');

    return `${y}-${m}-${d}`;
  }

  formatDisplayDate(date: string) {
    if (!date) return '';

    const [d, m, y] = date.split('/');

    const jsDate = new Date(`${y}-${m}-${d}`);

    return jsDate.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  }

  passengerText() {
    const total = this.searchForm.adults + this.searchForm.children + this.searchForm.infants;

    return `${total} Travellers, ${this.searchForm.class}`;
  }

  formatPlace(place: string) {
    if (!place) return '';

    const parts = place.split(' - ');

    return parts.length >= 2 ? `${parts[0]} - ${parts[1]}` : place;
  }

  filterFlights(from: string, to: string, departDate: string) {
    const searchDate = this.convertDate(departDate);

    this.searchResults = [];
    this.suggestedFlights = [];

    this.flights.forEach((flight) => {
      const flightDate = flight.departureTime.slice(0, 10);

      const fromMatch = flight.from.iataCode === from;
      const toMatch = flight.to.iataCode === to;
      const dateMatch = flightDate === searchDate;

      if (fromMatch && toMatch && dateMatch) {
        this.searchResults.push(flight);
      } else if (fromMatch || toMatch) {
        this.suggestedFlights.push(flight);
      }
    });

    this.filteredFlights = [...this.searchResults];

    this.buildAirlineFilters();

    console.log('Search Results:', this.searchResults);
  }

  updateSearch() {
    this.router.navigate([], {
      queryParams: {
        adults: this.searchForm.adults,
        childs: this.searchForm.children,
        infants: this.searchForm.infants,

        class: this.searchForm.class,

        depart_date: this.searchForm.depart_date,
        return_date: this.searchForm.return_date,

        from: this.searchForm.fromCode,
        to: this.searchForm.toCode,

        rnd_one: this.searchForm.tripType === 'round' ? 'R' : 'O',
      },
    });
  }

  buildAirlineFilters() {
    const map = new Map<string, string>();

    this.searchResults.forEach((flight) => {
      map.set(flight.airlineCode, flight.airline);
    });

    this.airlineFilters = Array.from(map.entries()).map(([code, name]) => ({
      code,
      name,
    }));
  }

  toggleAirline(code: string, event: any) {
    if (event.target.checked) {
      this.selectedAirlines.push(code);
    } else {
      this.selectedAirlines = this.selectedAirlines.filter((a) => a !== code);
    }

    this.applyFilters();
  }

  toggleStops(stop: number, event: any) {
    if (event.target.checked) {
      this.selectedStops.push(stop);
    } else {
      this.selectedStops = this.selectedStops.filter((s) => s !== stop);
    }

    this.applyFilters();
  }

  resetFilters() {
    this.filteredFlights = [...this.searchResults];

    if (this.filtersComponent) {
      this.filtersComponent.resetAllFilters();
    }
  }

  applyFilters() {
    this.filteredFlights = this.searchResults.filter((flight) => {
      const airlineMatch =
        this.selectedAirlines.length === 0 || this.selectedAirlines.includes(flight.airlineCode);

      const stopMatch =
        this.selectedStops.length === 0 || this.selectedStops.includes(flight.stops);

      const depHour = this.getHourFromTime(flight.departureTime);
      const arrHour = this.getHourFromTime(flight.arrivalTime);

      const depRange = this.getRange(depHour);
      const arrRange = this.getRange(arrHour);

      const departureMatch =
        this.selectedDepartureRanges.length === 0 ||
        this.selectedDepartureRanges.includes(depRange);

      const arrivalMatch =
        this.selectedArrivalRanges.length === 0 || this.selectedArrivalRanges.includes(arrRange);

      return airlineMatch && stopMatch && departureMatch && arrivalMatch;
    });
  }

  clearAirlines() {
    this.selectedAirlines = [];
    this.applyFilters();
  }

  clearStops() {
    this.selectedStops = [];
    this.applyFilters();
  }

  getHourFromTime(dateString: string): number {
    return new Date(dateString).getHours();
  }

  getRange(hour: number): string {
    const range = this.timeRanges.find((r) => hour >= r.start && hour < r.end);
    return range ? range.key : '';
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

  clearTimings() {
    this.selectedDepartureRanges = [];
    this.selectedArrivalRanges = [];
    this.applyFilters();
  }

  handleFilteredFlights(flights: Flight[]) {
    this.filteredFlights = flights;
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

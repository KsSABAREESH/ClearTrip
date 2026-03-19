import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePicker } from '../../../shared/components/date-picker/date-picker';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search-flight',
  imports: [CommonModule, FormsModule, DatePicker],
  templateUrl: './search-flight.html',
  styleUrl: './search-flight.css',
})
export class SearchFlight {
  constructor(private router: Router) {}

  @HostListener('document:click')
  closeAllDropdowns() {
    this.airportDropdownOpen = false;
    this.dropdownOpen = false;
  }

  airports = [
    { code: 'BLR', name: 'Bengaluru, IN - Kempegowda International Airport (BLR)' },
    { code: 'BOM', name: 'Mumbai, IN - Chatrapati Shivaji Airport (BOM)' },
    { code: 'DEL', name: 'New Delhi, IN - Indira Gandhi Airport (DEL)' },
    { code: 'CCU', name: 'Kolkata, IN - Netaji Subhas Chandra Bose Airport (CCU)' },
    { code: 'GOI', name: 'Goa, IN - Dabolim Airport (GOI)' },
    { code: 'HYD', name: 'Hyderabad, IN - Rajiv Gandhi International (HYD)' },
    { code: 'MAA', name: 'Chennai, IN - Chennai Airport (MAA)' },
  ];
  airportDropdownOpen = false;
  activeAirportField: 'from' | 'to' | null = null;

  fromAirport: any = null;
  toAirport: any = null;

  tripType = 'oneway';

  adults = 1;
  children = 0;
  infants = 0;

  cabin = 'economy';

  nonStopOnly = false;

  dropdownOpen = false;
  datePickerOpen = false;
  dateType: 'departure' | 'return' | null = null;

  activePicker: 'departure' | 'return' = 'departure';
  departureDate: Date | null = null;
  returnDate: Date | null = null;

  toggleDropdown(event: Event) {
    event.stopPropagation();
    this.dropdownOpen = !this.dropdownOpen;
  }

  openDatePicker(event: Event, type: 'departure' | 'return') {
    event.stopPropagation();
    this.dateType = type;
    this.datePickerOpen = true;
  }

  closeDatePicker() {
    this.datePickerOpen = false;
  }

  onTripTypeChange(type: 'oneway' | 'round') {
    this.tripType = type;

    if (type === 'oneway') {
      this.returnDate = null;
    }
  }

  passengerSummary(): string {
    const parts: string[] = [];

    if (this.adults > 0) {
      parts.push(`${this.adults} ${this.adults === 1 ? 'Adult' : 'Adults'}`);
    }

    if (this.children > 0) {
      parts.push(`${this.children} ${this.children === 1 ? 'Child' : 'Children'}`);
    }

    if (this.infants > 0) {
      parts.push(`${this.infants} ${this.infants === 1 ? 'Infant' : 'Infants'}`);
    }

    let cabinName = '';

    switch (this.cabin) {
      case 'economy':
        cabinName = 'Economy';
        break;
      case 'business':
        cabinName = 'Business class';
        break;
      case 'first':
        cabinName = 'First class';
        break;
      case 'premium':
        cabinName = 'Premium economy';
        break;
    }

    parts.push(cabinName);

    return parts.join(', ');
  }

  handleDateSelected(date: Date) {
    if (!this.departureDate || this.dateType === 'departure') {
      this.departureDate = date;
      this.returnDate = null;
      this.tripType = 'oneway';
    } else {
      if (date > this.departureDate) {
        this.returnDate = date;
        this.tripType = 'round';
      } else {
        this.departureDate = date;
        this.returnDate = null;
        this.tripType = 'oneway';
      }
    }

    this.datePickerOpen = false;
  }

  openAirportDropdown(event: Event, field: 'from' | 'to') {
    event.stopPropagation();

    if (this.activeAirportField === field) {
      this.airportDropdownOpen = !this.airportDropdownOpen;
    } else {
      this.activeAirportField = field;
      this.airportDropdownOpen = true;
    }
  }

  selectAirport(airport: any) {
    if (this.activeAirportField === 'from') {
      this.fromAirport = airport;
    } else {
      this.toAirport = airport;
    }

    this.airportDropdownOpen = false;
  }

  capitalize(value: string) {
    return value.charAt(0).toUpperCase() + value.slice(1);
  }

  searchFlights() {
    const params = {
      adults: this.adults,
      childs: this.children,
      infants: this.infants,

      class: this.capitalize(this.cabin),

      depart_date: this.formatDate(this.departureDate),
      return_date: this.returnDate ? this.formatDate(this.returnDate) : '',

      from: this.fromAirport?.code,
      to: this.toAirport?.code,

      origin: `${this.fromAirport?.code} - ${this.fromAirport?.name}`,
      destination: `${this.toAirport?.code} - ${this.toAirport?.name}`,

      intl: 'n',

      sft: '',

      sd: Date.now(),

      rnd_one: this.tripType === 'round' ? 'R' : 'O',

      isCfw: false,
      isFF: false,

      sourceCountry: this.fromAirport?.name.split(',')[0],
      destinationCountry: this.toAirport?.name.split(',')[0],

      nonStop: this.nonStopOnly ? 'true' : '',
    };

    this.router.navigate(['/flights/results'], {
      queryParams: params,
    });
  }

  formatDate(date: Date | null): string | null {
    if (!date) return null;

    const d = date.getDate().toString().padStart(2, '0');
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    const y = date.getFullYear();

    return `${d}/${m}/${y}`;
  }
}

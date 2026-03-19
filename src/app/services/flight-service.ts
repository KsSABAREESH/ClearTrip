import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Flight } from '../models/flight';

@Injectable({
  providedIn: 'root',
})
export class FlightService {
  private API = 'http://localhost:3000/flights';

  constructor(private http: HttpClient) {}

  getFlights(): Observable<Flight[]> {
    return this.http.get<Flight[]>(this.API);
  }

  getFlightById(id: string): Observable<Flight> {
    return this.http.get<Flight>(`${this.API}/${id}`);
  }
}

export interface Flight {
  id: string;
  flightNumber: string;
  airline: string;
  airlineCode: string;

  from: {
    city: string;
    airport: string;
    iataCode: string;
    country: string;
  };

  to: {
    city: string;
    airport: string;
    iataCode: string;
    country: string;
  };

  departureTime: string;
  arrivalTime: string;
  duration: string;

  price: number;
  currency: string;
  stops: number;
}

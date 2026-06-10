export type CabinClass = "Economy" | "Premium Economy" | "Business";
export type FlightStatus = "On Time" | "Boarding" | "Delayed" | "Departed";
export type BookingStatus = "Confirmed" | "Checked In" | "Completed" | "Cancelled";
export type SeatStatus = "available" | "occupied" | "selected";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  tier: "Explorer" | "Silver" | "Gold";
}

export interface Airline {
  id: string;
  name: string;
  code: string;
  color: string;
  logoText: string;
  rating: number;
}

export interface Airport {
  id: string;
  code: string;
  city: string;
  name: string;
  country: string;
  timezone: string;
}

export interface Seat {
  id: string;
  number: string;
  row: number;
  column: string;
  cabin: CabinClass;
  status: SeatStatus;
  price: number;
  features: string[];
}

export interface Flight {
  id: string;
  flightNumber: string;
  airlineId: string;
  originId: string;
  destinationId: string;
  departureDate: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  stops: number;
  aircraft: string;
  terminal: string;
  gate: string;
  status: FlightStatus;
  delayRisk: number;
  inventory: Record<CabinClass, number>;
  fares: Record<CabinClass, number>;
  amenities: string[];
  baggage: string;
  seats: Seat[];
}

export interface Passenger {
  id: string;
  title: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  documentNumber: string;
  seatNumber?: string;
}

export interface SearchCriteria {
  originId: string;
  destinationId: string;
  departureDate: string;
  returnDate?: string;
  passengers: number;
  cabin: CabinClass;
  tripType: "One way" | "Round trip";
}

export interface FareBreakdown {
  baseFare: number;
  taxes: number;
  convenienceFee: number;
  seatFees: number;
  discount: number;
  total: number;
}

export interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  currency: "INR";
  method: "Card" | "UPI" | "Net Banking";
  status: "Paid" | "Pending" | "Refunded";
  transactionId: string;
  paidAt: string;
}

export interface StatusEvent {
  label: string;
  timestamp: string;
  complete: boolean;
}

export interface Booking {
  id: string;
  pnr: string;
  userId: string;
  flightId: string;
  passengers: Passenger[];
  status: BookingStatus;
  fare: FareBreakdown;
  payment: Payment;
  bookedAt: string;
  couponCode?: string;
  statusEvents: StatusEvent[];
}

export interface Coupon {
  code: string;
  label: string;
  discountPercent: number;
  maxDiscount: number;
  minimumFare: number;
}

export interface RecentSearch {
  id: string;
  criteria: SearchCriteria;
  searchedAt: string;
}

export interface AnalyticsSummary {
  totalBookings: number;
  revenue: number;
  occupancyRate: number;
  activeFlights: number;
}

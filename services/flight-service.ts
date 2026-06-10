import { airlines, airports, flights } from "@/data/mock-database";
import type { CabinClass, Flight, SearchCriteria, Seat } from "@/types/domain";

export const flightService = {
  search(criteria: SearchCriteria): Flight[] {
    const matches = flights.filter(
      (flight) =>
        flight.originId === criteria.originId &&
        flight.destinationId === criteria.destinationId,
    );
    return matches.length > 0 ? matches : flights.slice(0, 4);
  },

  getById(id: string): Flight | undefined {
    return flights.find((flight) => flight.id === id);
  },

  getAirline(airlineId: string) {
    return airlines.find((airline) => airline.id === airlineId) ?? airlines[0];
  },

  getAirport(airportId: string) {
    return airports.find((airport) => airport.id === airportId) ?? airports[0];
  },

  getSeatRecommendations(
    flight: Flight,
    passengerCount: number,
    cabin: CabinClass,
  ): Seat[] {
    const available = flight.seats.filter(
      (seat) => seat.status === "available" && seat.cabin === cabin,
    );
    const grouped = new Map<number, Seat[]>();
    available.forEach((seat) => {
      grouped.set(seat.row, [...(grouped.get(seat.row) ?? []), seat]);
    });
    const together = [...grouped.values()].find((row) => row.length >= passengerCount);
    return (together ?? available).slice(0, passengerCount);
  },

  cheapest(criteria: SearchCriteria) {
    return [...this.search(criteria)].sort(
      (a, b) => a.fares[criteria.cabin] - b.fares[criteria.cabin],
    )[0];
  },

  bestDates() {
    return [
      { date: "2026-07-16", savings: 820 },
      { date: "2026-07-18", savings: 560 },
      { date: "2026-07-22", savings: 730 },
    ];
  },
};

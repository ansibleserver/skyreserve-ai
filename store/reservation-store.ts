"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { savedPassengers, seedBookings } from "@/data/mock-database";
import { bookingService } from "@/services/booking-service";
import type {
  Booking,
  CabinClass,
  Flight,
  Passenger,
  RecentSearch,
  SearchCriteria,
} from "@/types/domain";

interface ReservationState {
  search: SearchCriteria;
  selectedFlightId: string | null;
  passengers: Passenger[];
  selectedSeats: string[];
  couponCode: string;
  bookings: Booking[];
  savedPassengers: Passenger[];
  recentSearches: RecentSearch[];
  favorites: string[];
  theme: "light" | "dark";
  setSearch: (search: SearchCriteria) => void;
  selectFlight: (flightId: string) => void;
  setPassengers: (passengers: Passenger[]) => void;
  setSeats: (seats: string[]) => void;
  setCoupon: (code: string) => void;
  toggleFavorite: (flightId: string) => void;
  toggleTheme: () => void;
  addSavedPassenger: (passenger: Passenger) => void;
  createBooking: (flight: Flight, method: Booking["payment"]["method"]) => Booking;
}

const defaultSearch: SearchCriteria = {
  originId: "DEL",
  destinationId: "BOM",
  departureDate: "2026-07-18",
  passengers: 1,
  cabin: "Economy",
  tripType: "One way",
};

export const useReservationStore = create<ReservationState>()(
  persist(
    (set, get) => ({
      search: defaultSearch,
      selectedFlightId: null,
      passengers: [],
      selectedSeats: [],
      couponCode: "",
      bookings: seedBookings,
      savedPassengers,
      recentSearches: [],
      favorites: [],
      theme: "light",
      setSearch: (search) =>
        set((state) => ({
          search,
          recentSearches: [
            { id: crypto.randomUUID(), criteria: search, searchedAt: new Date().toISOString() },
            ...state.recentSearches,
          ].slice(0, 5),
        })),
      selectFlight: (selectedFlightId) =>
        set({ selectedFlightId, selectedSeats: [], passengers: [], couponCode: "" }),
      setPassengers: (passengers) => set({ passengers }),
      setSeats: (selectedSeats) =>
        set((state) => ({
          selectedSeats,
          passengers: state.passengers.map((passenger, index) => ({
            ...passenger,
            seatNumber: selectedSeats[index],
          })),
        })),
      setCoupon: (couponCode) => set({ couponCode: couponCode.toUpperCase() }),
      toggleFavorite: (flightId) =>
        set((state) => ({
          favorites: state.favorites.includes(flightId)
            ? state.favorites.filter((id) => id !== flightId)
            : [...state.favorites, flightId],
        })),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
      addSavedPassenger: (passenger) =>
        set((state) => ({
          savedPassengers: state.savedPassengers.some(
            (item) => item.documentNumber === passenger.documentNumber,
          )
            ? state.savedPassengers
            : [...state.savedPassengers, passenger],
        })),
      createBooking: (flight, method) => {
        const state = get();
        const id = crypto.randomUUID();
        const fare = bookingService.calculateFare(
          flight,
          state.search.cabin as CabinClass,
          state.passengers,
          state.couponCode,
        );
        const booking: Booking = {
          id,
          pnr: bookingService.createPnr(),
          userId: "usr-001",
          flightId: flight.id,
          passengers: state.passengers,
          status: "Confirmed",
          fare,
          payment: bookingService.createPayment(id, fare.total, method),
          bookedAt: new Date().toISOString(),
          couponCode: state.couponCode || undefined,
          statusEvents: bookingService.statusEvents(),
        };
        set((current) => ({ bookings: [booking, ...current.bookings] }));
        return booking;
      },
    }),
    { name: "skyreserve-ai-store" },
  ),
);

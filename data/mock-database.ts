import type {
  Airline,
  Airport,
  Booking,
  Coupon,
  Flight,
  Passenger,
  Seat,
  User,
} from "@/types/domain";

export const currentUser: User = {
  id: "usr-001",
  name: "Dheeraj Pandey",
  email: "dheeraj@skyreserve.ai",
  phone: "+91 98765 43210",
  tier: "Gold",
};

export const airlines: Airline[] = [
  { id: "air-sr", name: "SkyReserve Air", code: "SR", color: "#4f46e5", logoText: "SR", rating: 4.8 },
  { id: "air-ai", name: "Air India", code: "AI", color: "#dc2626", logoText: "AI", rating: 4.3 },
  { id: "air-6e", name: "IndiGo", code: "6E", color: "#2563eb", logoText: "6E", rating: 4.5 },
  { id: "air-ak", name: "Akasa Air", code: "QP", color: "#f97316", logoText: "QP", rating: 4.2 },
];

export const airports: Airport[] = [
  { id: "DEL", code: "DEL", city: "New Delhi", name: "Indira Gandhi International Airport", country: "India", timezone: "IST" },
  { id: "BOM", code: "BOM", city: "Mumbai", name: "Chhatrapati Shivaji Maharaj International", country: "India", timezone: "IST" },
  { id: "BLR", code: "BLR", city: "Bengaluru", name: "Kempegowda International Airport", country: "India", timezone: "IST" },
  { id: "GOI", code: "GOI", city: "Goa", name: "Dabolim Airport", country: "India", timezone: "IST" },
  { id: "DXB", code: "DXB", city: "Dubai", name: "Dubai International Airport", country: "UAE", timezone: "GST" },
  { id: "SIN", code: "SIN", city: "Singapore", name: "Changi Airport", country: "Singapore", timezone: "SGT" },
  { id: "HYD", code: "HYD", city: "Hyderabad", name: "Rajiv Gandhi International Airport", country: "India", timezone: "IST" },
  { id: "CCU", code: "CCU", city: "Kolkata", name: "Netaji Subhas Chandra Bose International", country: "India", timezone: "IST" },
];

function createSeats(seed: number): Seat[] {
  const seats: Seat[] = [];
  const columns = ["A", "B", "C", "D", "E", "F"];
  for (let row = 1; row <= 18; row += 1) {
    columns.forEach((column, columnIndex) => {
      const occupied = (row * 7 + columnIndex * 3 + seed) % 9 < 3;
      const isWindow = column === "A" || column === "F";
      const isAisle = column === "C" || column === "D";
      seats.push({
        id: `${seed}-${row}${column}`,
        number: `${row}${column}`,
        row,
        column,
        cabin: row <= 3 ? "Business" : row <= 6 ? "Premium Economy" : "Economy",
        status: occupied ? "occupied" : "available",
        price: row <= 3 ? 1800 : row <= 6 ? 900 : isWindow ? 450 : isAisle ? 350 : 250,
        features: [
          ...(isWindow ? ["Window"] : []),
          ...(isAisle ? ["Aisle"] : []),
          ...(row === 7 ? ["Extra legroom"] : []),
        ],
      });
    });
  }
  return seats;
}

const flightTemplates = [
  ["flight-101", "SR 101", "air-sr", "DEL", "BOM", "06:15", "08:25", 130, 0, 12, "On Time"],
  ["flight-203", "6E 203", "air-6e", "DEL", "BOM", "09:40", "11:55", 135, 0, 24, "On Time"],
  ["flight-305", "AI 305", "air-ai", "DEL", "BOM", "14:20", "16:35", 135, 0, 38, "Delayed"],
  ["flight-407", "QP 407", "air-ak", "DEL", "BOM", "18:10", "20:25", 135, 0, 17, "On Time"],
  ["flight-510", "SR 510", "air-sr", "BOM", "BLR", "07:30", "09:15", 105, 0, 9, "Boarding"],
  ["flight-611", "AI 611", "air-ai", "BOM", "BLR", "12:10", "13:55", 105, 0, 31, "On Time"],
  ["flight-720", "SR 720", "air-sr", "DEL", "GOI", "08:00", "10:35", 155, 0, 14, "On Time"],
  ["flight-880", "6E 880", "air-6e", "BLR", "GOI", "16:30", "17:50", 80, 0, 22, "On Time"],
] as const;

export const flights: Flight[] = flightTemplates.map((item, index) => ({
  id: item[0],
  flightNumber: item[1],
  airlineId: item[2],
  originId: item[3],
  destinationId: item[4],
  departureDate: "2026-07-18",
  departureTime: item[5],
  arrivalTime: item[6],
  durationMinutes: item[7],
  stops: item[8],
  aircraft: index % 2 ? "Airbus A320neo" : "Boeing 737 MAX 8",
  terminal: `T${(index % 3) + 1}`,
  gate: `${String.fromCharCode(65 + (index % 4))}${12 + index}`,
  status: item[10],
  delayRisk: item[9],
  inventory: { Economy: 96 - index * 3, "Premium Economy": 18, Business: 12 },
  fares: {
    Economy: 4299 + index * 350,
    "Premium Economy": 7499 + index * 420,
    Business: 14299 + index * 700,
  },
  amenities: ["Wi-Fi", "In-seat power", "Meals", "Entertainment"],
  baggage: "15 kg check-in + 7 kg cabin",
  seats: createSeats(index + 1),
}));

export const savedPassengers: Passenger[] = [
  {
    id: "pax-saved-1",
    title: "Mr",
    firstName: "Dheeraj",
    lastName: "Pandey",
    email: "dheeraj@skyreserve.ai",
    phone: "+91 98765 43210",
    dateOfBirth: "1997-08-12",
    gender: "Male",
    nationality: "Indian",
    documentNumber: "P1234567",
  },
  {
    id: "pax-saved-2",
    title: "Mrs",
    firstName: "Aarohi",
    lastName: "Pandey",
    email: "aarohi@example.com",
    phone: "+91 99887 76655",
    dateOfBirth: "1998-11-03",
    gender: "Female",
    nationality: "Indian",
    documentNumber: "P7654321",
  },
];

export const coupons: Coupon[] = [
  { code: "SKYAI10", label: "AI launch offer", discountPercent: 10, maxDiscount: 1500, minimumFare: 4000 },
  { code: "FLYSMART", label: "Smart traveller deal", discountPercent: 7, maxDiscount: 900, minimumFare: 3000 },
  { code: "WELCOME500", label: "New traveller reward", discountPercent: 0, maxDiscount: 500, minimumFare: 3500 },
];

export const seedBookings: Booking[] = [
  {
    id: "booking-seed-1",
    pnr: "SKY7AI",
    userId: currentUser.id,
    flightId: "flight-720",
    passengers: [{ ...savedPassengers[0], seatNumber: "9A" }],
    status: "Checked In",
    fare: { baseFare: 6399, taxes: 768, convenienceFee: 299, seatFees: 450, discount: 500, total: 7416 },
    payment: {
      id: "pay-seed-1",
      bookingId: "booking-seed-1",
      amount: 7416,
      currency: "INR",
      method: "UPI",
      status: "Paid",
      transactionId: "TXN88421065",
      paidAt: "2026-06-08T10:30:00.000Z",
    },
    bookedAt: "2026-06-08T10:30:00.000Z",
    couponCode: "WELCOME500",
    statusEvents: [
      { label: "Booking confirmed", timestamp: "08 Jun, 10:30", complete: true },
      { label: "Payment received", timestamp: "08 Jun, 10:31", complete: true },
      { label: "Web check-in completed", timestamp: "17 Jul, 18:05", complete: true },
      { label: "Boarding", timestamp: "18 Jul, 07:20", complete: false },
    ],
  },
];

export const bookingTrendData = [
  { month: "Jan", bookings: 1240, revenue: 8.2 },
  { month: "Feb", bookings: 1420, revenue: 9.1 },
  { month: "Mar", bookings: 1680, revenue: 11.4 },
  { month: "Apr", bookings: 1510, revenue: 10.2 },
  { month: "May", bookings: 1890, revenue: 13.1 },
  { month: "Jun", bookings: 2140, revenue: 15.8 },
];

export const routeAnalytics = [
  { route: "DEL-BOM", bookings: 2840, occupancy: 91 },
  { route: "BOM-BLR", bookings: 2310, occupancy: 87 },
  { route: "DEL-GOI", bookings: 1980, occupancy: 94 },
  { route: "BLR-GOI", bookings: 1420, occupancy: 82 },
  { route: "DEL-DXB", bookings: 1210, occupancy: 89 },
];

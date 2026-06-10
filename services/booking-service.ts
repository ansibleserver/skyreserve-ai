import { coupons } from "@/data/mock-database";
import type {
  Booking,
  FareBreakdown,
  Flight,
  Passenger,
  Payment,
} from "@/types/domain";

function generateCode(length: number) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

export const bookingService = {
  calculateFare(
    flight: Flight,
    cabin: keyof Flight["fares"],
    passengers: Passenger[],
    couponCode?: string,
  ): FareBreakdown {
    const baseFare = flight.fares[cabin] * passengers.length;
    const seatFees = passengers.reduce((total, passenger) => {
      const seat = flight.seats.find((item) => item.number === passenger.seatNumber);
      return total + (seat?.price ?? 0);
    }, 0);
    const taxes = Math.round(baseFare * 0.12);
    const convenienceFee = 299;
    const coupon = coupons.find((item) => item.code === couponCode);
    const percentageDiscount = coupon
      ? Math.round(baseFare * (coupon.discountPercent / 100))
      : 0;
    const discount =
      coupon && baseFare >= coupon.minimumFare
        ? Math.min(coupon.maxDiscount, percentageDiscount || coupon.maxDiscount)
        : 0;

    return {
      baseFare,
      taxes,
      convenienceFee,
      seatFees,
      discount,
      total: baseFare + taxes + convenienceFee + seatFees - discount,
    };
  },

  createPayment(bookingId: string, amount: number, method: Payment["method"]): Payment {
    return {
      id: crypto.randomUUID(),
      bookingId,
      amount,
      currency: "INR",
      method,
      status: "Paid",
      transactionId: `TXN${Date.now().toString().slice(-8)}`,
      paidAt: new Date().toISOString(),
    };
  },

  createPnr() {
    return `SKY${generateCode(3)}`;
  },

  statusEvents(): Booking["statusEvents"] {
    const time = new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());
    return [
      { label: "Booking confirmed", timestamp: time, complete: true },
      { label: "Payment received", timestamp: time, complete: true },
      { label: "Web check-in", timestamp: "Opens 48 hours before departure", complete: false },
      { label: "Boarding", timestamp: "Track live on travel day", complete: false },
    ];
  },
};

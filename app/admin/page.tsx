"use client";

import { Activity, CircleDollarSign, PlaneTakeoff, Route, Sparkles, TicketCheck, UsersRound } from "lucide-react";
import { MetricCard } from "@/components/ui/metric-card";
import { StatusBadge } from "@/components/ui/status-badge";
import { airlines, flights, routeAnalytics } from "@/data/mock-database";
import { BookingTrendChart, RouteChart } from "@/features/admin/components/analytics-charts";
import { useHydrated } from "@/lib/use-hydrated";
import { useReservationStore } from "@/store/reservation-store";

export default function AdminPage() {
  const hydrated = useHydrated();
  const bookings = useReservationStore((state) => state.bookings);
  const revenue = bookings.reduce((total,booking)=>total+booking.fare.total,0)+15800000;
  if (!hydrated) return <main className="min-h-screen bg-slate-50 dark:bg-slate-950" />;

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 dark:bg-slate-950 sm:px-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600">Airline operations</p><h1 className="mt-2 text-4xl font-black text-slate-950 dark:text-white">Executive dashboard</h1><p className="mt-2 text-slate-500">Commercial performance and network intelligence for SkyReserve AI.</p></div><div className="flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-xs font-black text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"><Activity className="size-4" /> Live systems operational</div></div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4"><MetricCard label="Total bookings" value={(12840+bookings.length).toLocaleString("en-IN")} change="+14.8%" icon={TicketCheck} /><MetricCard label="Gross revenue" value={`₹${(revenue/10000000).toFixed(2)}Cr`} change="+18.2%" icon={CircleDollarSign} accent="emerald" /><MetricCard label="Occupancy rate" value="88.6%" change="+3.4%" icon={UsersRound} accent="amber" /><MetricCard label="Active flights" value="142" change="98.2% OTP" icon={PlaneTakeoff} accent="rose" /></div>
        <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]"><section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"><div className="flex items-center justify-between"><div><p className="text-lg font-black">Booking trends</p><p className="text-sm text-slate-500">Monthly reservation volume</p></div><span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-black text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">Last 6 months</span></div><div className="mt-5"><BookingTrendChart /></div></section><section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"><div className="flex items-center gap-2"><Route className="size-5 text-violet-600" /><div><p className="text-lg font-black">Popular routes</p><p className="text-sm text-slate-500">Bookings by city pair</p></div></div><div className="mt-5"><RouteChart /></div></section></div>
        <div className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_.7fr]">
          <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"><div className="border-b border-slate-100 px-6 py-5 dark:border-slate-800"><h2 className="text-lg font-black">Live flight operations</h2><p className="text-sm text-slate-500">Status and delay intelligence</p></div><div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm"><thead className="bg-slate-50 text-xs font-black uppercase tracking-wider text-slate-400 dark:bg-slate-950/50"><tr><th className="px-6 py-3">Flight</th><th className="px-6 py-3">Route</th><th className="px-6 py-3">Departure</th><th className="px-6 py-3">Status</th><th className="px-6 py-3">AI risk</th></tr></thead><tbody>{flights.slice(0,5).map((flight)=>{const airline=airlines.find((item)=>item.id===flight.airlineId);return <tr key={flight.id} className="border-t border-slate-100 dark:border-slate-800"><td className="px-6 py-4 font-black">{airline?.logoText} {flight.flightNumber}</td><td className="px-6 py-4">{flight.originId} → {flight.destinationId}</td><td className="px-6 py-4">{flight.departureTime}</td><td className="px-6 py-4"><StatusBadge status={flight.status} /></td><td className="px-6 py-4"><span className={`font-black ${flight.delayRisk<20?"text-emerald-600":flight.delayRisk<35?"text-amber-600":"text-rose-600"}`}>{flight.delayRisk}%</span></td></tr>})}</tbody></table></div></section>
          <aside className="rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 p-7 text-white shadow-xl"><Sparkles className="size-7 text-amber-300" /><h2 className="mt-5 text-2xl font-black">AI network briefing</h2><p className="mt-3 leading-7 text-indigo-100">DEL–GOI is operating at 94% occupancy. Consider adding one evening frequency over the next holiday weekend.</p><div className="mt-6 space-y-3">{routeAnalytics.slice(0,3).map((route)=><div key={route.route} className="rounded-2xl bg-white/10 p-4 backdrop-blur"><div className="flex justify-between"><span className="font-black">{route.route}</span><span className="text-sm font-black text-emerald-300">{route.occupancy}%</span></div><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-white" style={{width:`${route.occupancy}%`}} /></div></div>)}</div></aside>
        </div>
      </div>
    </main>
  );
}

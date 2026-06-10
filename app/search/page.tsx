"use client";

import { CalendarDays, Heart, Sparkles, TrendingDown } from "lucide-react";
import { FlightCard } from "@/components/flight-card";
import { SearchForm } from "@/components/search-form";
import { flightService } from "@/services/flight-service";
import { useReservationStore } from "@/store/reservation-store";

export default function SearchPage() {
  const search = useReservationStore((state) => state.search);
  const recent = useReservationStore((state) => state.recentSearches);
  const favorites = useReservationStore((state) => state.favorites);
  const results = flightService.search(search);
  const cheapest = flightService.cheapest(search);

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"><div className="mx-auto max-w-[1440px] px-5 py-7 sm:px-8"><SearchForm compact /></div></section>
      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-10 sm:px-8 xl:grid-cols-[260px_1fr]">
        <aside className="space-y-5">
          <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 p-6 text-white"><Sparkles className="size-6 text-amber-300" /><h2 className="mt-4 text-lg font-black">AI fare insight</h2><p className="mt-2 text-sm leading-6 text-indigo-100">{cheapest.flightNumber} is the cheapest option. Prices are likely to rise in the next 48 hours.</p><div className="mt-4 flex items-center gap-2 text-sm font-black"><TrendingDown className="size-4" /> Book now for best value</div></div>
          <div className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"><h3 className="font-black text-slate-950 dark:text-white">Smart date options</h3><div className="mt-4 space-y-3">{flightService.bestDates().map((item) => <div key={item.date} className="flex items-center justify-between rounded-xl bg-slate-50 p-3 text-sm dark:bg-slate-800"><span className="flex items-center gap-2 font-bold text-slate-700 dark:text-slate-200"><CalendarDays className="size-4 text-indigo-500" />{new Intl.DateTimeFormat("en-IN",{day:"numeric",month:"short"}).format(new Date(`${item.date}T12:00:00`))}</span><span className="text-xs font-black text-emerald-600">Save ₹{item.savings}</span></div>)}</div></div>
          <div className="rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"><h3 className="flex items-center gap-2 font-black text-slate-950 dark:text-white"><Heart className="size-4 text-rose-500" /> Saved flights</h3><p className="mt-2 text-sm text-slate-500">{favorites.length} favorite{favorites.length === 1 ? "" : "s"} saved</p><p className="mt-4 text-xs text-slate-400">{recent.length} recent search{recent.length === 1 ? "" : "es"} stored</p></div>
        </aside>
        <section>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600">{results.length} curated options</p><h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">{flightService.getAirport(search.originId).city} to {flightService.getAirport(search.destinationId).city}</h1><p className="mt-2 text-slate-500">{search.passengers} traveller{search.passengers > 1 ? "s" : ""} · {search.cabin} · {search.tripType}</p></div><select className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold dark:border-slate-700 dark:bg-slate-900"><option>AI recommended</option><option>Lowest price</option><option>Earliest departure</option></select></div>
          <div className="mt-7 space-y-5">{results.map((flight) => <FlightCard key={flight.id} flight={flight} />)}</div>
        </section>
      </div>
    </main>
  );
}

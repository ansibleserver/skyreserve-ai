import Link from "next/link";
import { ArrowRight, Bot, ChartNoAxesCombined, Globe2, Plane, ShieldCheck, Sparkles, TicketCheck, UsersRound } from "lucide-react";
import { SearchForm } from "@/components/search-form";

const stats = [
  { value: "2.4M+", label: "travellers served" },
  { value: "180+", label: "global destinations" },
  { value: "99.2%", label: "booking success rate" },
  { value: "4.8/5", label: "traveller rating" },
];

const destinations = [
  { city: "Dubai", code: "DXB", price: "₹18,900", gradient: "from-amber-500 to-orange-700" },
  { city: "Singapore", code: "SIN", price: "₹24,400", gradient: "from-cyan-500 to-blue-800" },
  { city: "Goa", code: "GOI", price: "₹4,299", gradient: "from-violet-500 to-indigo-800" },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-white dark:bg-slate-950">
      <section className="relative isolate bg-slate-950 pb-32 pt-20 text-white sm:pt-28">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-28 top-0 size-[34rem] rounded-full bg-indigo-600/25 blur-3xl" />
          <div className="absolute right-0 top-0 h-full w-2/3 bg-[radial-gradient(circle_at_60%_35%,rgba(124,58,237,.24),transparent_55%)]" />
          <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.06)_1px,transparent_1px)] [background-size:72px_72px]" />
          <Plane className="animate-flight absolute bottom-10 left-0 size-24 fill-indigo-500/40 text-indigo-300" />
        </div>
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-indigo-100"><Sparkles className="size-4 text-amber-300" /> AI-powered airline reservation platform</div>
            <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[1.02] tracking-[-0.05em] sm:text-6xl lg:text-7xl">Travel intelligence, built into every journey.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">Discover better fares, make smarter seat choices, and manage every passenger with an enterprise-grade booking experience.</p>
            <div className="mt-8 flex flex-wrap gap-5 text-sm font-bold text-slate-300"><span className="flex items-center gap-2"><Bot className="size-5 text-indigo-300" /> AI travel planning</span><span className="flex items-center gap-2"><ShieldCheck className="size-5 text-emerald-400" /> Secure payments</span><span className="flex items-center gap-2"><TicketCheck className="size-5 text-violet-300" /> Instant boarding passes</span></div>
          </div>
          <div className="hidden lg:block">
            <div className="relative mx-auto h-96 max-w-md">
              <div className="absolute inset-8 rounded-full border border-indigo-400/20" />
              <div className="absolute inset-20 rounded-full border border-violet-400/20" />
              <div className="animate-float absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"><span className="grid size-28 place-items-center rounded-[2rem] bg-gradient-to-br from-indigo-500 to-violet-600 shadow-2xl shadow-indigo-500/40"><Plane className="size-14 -rotate-12 fill-white/20" /></span></div>
              <div className="absolute bottom-4 left-0 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl"><p className="text-xs font-bold text-indigo-200">AI PRICE INSIGHT</p><p className="mt-1 text-xl font-black">Save ₹1,280</p><p className="text-xs text-slate-300">Fly 2 days earlier</p></div>
              <div className="absolute right-0 top-8 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl"><p className="text-xs font-bold text-emerald-300">LOW DELAY RISK</p><p className="mt-1 text-xl font-black">92% on time</p></div>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-[1440px] translate-y-1/2 px-5 sm:px-8"><SearchForm /></div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-20 pt-48 sm:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{stats.map((stat) => <div key={stat.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900"><p className="text-3xl font-black text-slate-950 dark:text-white">{stat.value}</p><p className="mt-1 text-sm font-semibold text-slate-500">{stat.label}</p></div>)}</div>
        <div className="mt-24 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600">AI destination picks</p><h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950 dark:text-white">Where the world is going</h2></div><Link href="/search" className="flex items-center gap-2 font-black text-indigo-600">Explore routes <ArrowRight className="size-4" /></Link></div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">{destinations.map((destination) => <Link href="/search" key={destination.code} className={`group relative min-h-72 overflow-hidden rounded-3xl bg-gradient-to-br ${destination.gradient} p-7 text-white shadow-xl`}><Globe2 className="absolute -right-8 -top-8 size-48 text-white/10 transition group-hover:scale-110" /><div className="relative flex h-full flex-col justify-between"><span className="w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-black backdrop-blur">Trending now</span><div><p className="text-sm font-bold text-white/70">{destination.code}</p><h3 className="text-4xl font-black">{destination.city}</h3><p className="mt-2 font-bold">from {destination.price}</p></div></div></Link>)}</div>
      </section>

      <section className="bg-slate-50 py-24 dark:bg-slate-900/50">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center"><p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600">One intelligent platform</p><h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950 dark:text-white">Designed for travellers. Built for airlines.</h2></div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[{ icon: Bot, title: "AI journey intelligence", text: "Price signals, delay risk, travel tips, and smart recommendations at every step." },{ icon: UsersRound, title: "Effortless group booking", text: "Manage multiple passengers, saved profiles, and seat assignments in one workflow." },{ icon: ChartNoAxesCombined, title: "Operational clarity", text: "Premium analytics for bookings, revenue, occupancy, routes, and flight performance." }].map((item) => <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900"><span className="grid size-12 place-items-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300"><item.icon className="size-6" /></span><h3 className="mt-5 text-xl font-black text-slate-950 dark:text-white">{item.title}</h3><p className="mt-2 leading-7 text-slate-500">{item.text}</p></article>)}
          </div>
        </div>
      </section>
    </main>
  );
}

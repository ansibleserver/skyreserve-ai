import Link from "next/link";
import { Logo } from "@/components/ui/logo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-10 sm:px-8 md:grid-cols-[1fr_auto_auto] md:items-center">
        <div>
          <Logo />
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
            Enterprise airline reservations, intelligent trip planning, and operational insight in one platform.
          </p>
        </div>
        <div className="flex gap-6 text-sm font-bold text-slate-500 dark:text-slate-400">
          <Link href="/search">Flights</Link>
          <Link href="/bookings">Bookings</Link>
          <Link href="/admin">Admin</Link>
        </div>
        <div className="text-sm text-slate-400 md:text-right">
          <p>Built by Dheeraj Pandey</p>
          <p className="mt-1">SkyReserve AI © 2026</p>
        </div>
      </div>
    </footer>
  );
}

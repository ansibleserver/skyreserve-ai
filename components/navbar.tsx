"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, LayoutDashboard, Menu, Moon, Search, Sun, Ticket, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/ui/logo";
import { useReservationStore } from "@/store/reservation-store";

const links = [
  { href: "/search", label: "Book flights", icon: Search },
  { href: "/bookings", label: "My trips", icon: Ticket },
  { href: "/admin", label: "Operations", icon: LayoutDashboard },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const theme = useReservationStore((state) => state.theme);
  const toggleTheme = useReservationStore((state) => state.toggleTheme);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${
                  active
                    ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                <link.icon className="size-4" /> {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="grid size-10 place-items-center rounded-full border border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300"
          >
            {theme === "light" ? <Moon className="size-4" /> : <Sun className="size-4" />}
          </button>
          <Link href="/search" className="flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-extrabold text-white shadow-lg dark:bg-indigo-600">
            <Bot className="size-4" /> Plan with AI
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid size-10 place-items-center rounded-xl border border-slate-200 dark:border-slate-700 lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-950 lg:hidden">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-4 py-3 font-bold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900">
              <link.icon className="size-4" /> {link.label}
            </Link>
          ))}
          <button type="button" onClick={toggleTheme} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 font-bold text-slate-700 dark:text-slate-200">
            {theme === "light" ? <Moon className="size-4" /> : <Sun className="size-4" />} {theme === "light" ? "Dark mode" : "Light mode"}
          </button>
        </nav>
      )}
    </header>
  );
}

"use client";

import { useEffect } from "react";
import { useReservationStore } from "@/store/reservation-store";

export function AppShell({ children }: { children: React.ReactNode }) {
  const theme = useReservationStore((state) => state.theme);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);
  return children;
}

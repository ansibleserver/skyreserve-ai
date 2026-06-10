"use client";

import { Bot, ChevronRight, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { flightService } from "@/services/flight-service";
import { useReservationStore } from "@/store/reservation-store";

const prompts = ["Find the cheapest flight", "Recommend a seat", "Best dates to travel", "Share a smart travel tip"];

export function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("Hi, I’m Sky, your AI travel copilot. How can I help?");
  const search = useReservationStore((state) => state.search);

  function answer(prompt: string) {
    if (prompt.includes("cheapest")) {
      const flight = flightService.cheapest(search);
      setMessage(`Best value: ${flight.flightNumber} at ₹${flight.fares[search.cabin].toLocaleString("en-IN")} with a ${flight.delayRisk}% delay risk.`);
    } else if (prompt.includes("seat")) {
      setMessage("For comfort, choose a window seat in rows 8-11. For a quick exit, pick an aisle seat near the front.");
    } else if (prompt.includes("dates")) {
      setMessage("Flying on 16 July could save about ₹820. Midweek morning departures are currently the best value.");
    } else {
      setMessage("Smart tip: check in online 24 hours early and keep a digital copy of your boarding pass available offline.");
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-[min(360px,calc(100vw-40px))] overflow-hidden rounded-3xl border border-indigo-200 bg-white shadow-2xl dark:border-indigo-500/30 dark:bg-slate-900">
          <div className="flex items-center justify-between bg-gradient-to-r from-indigo-600 to-violet-600 p-5 text-white">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-white/15"><Bot className="size-5" /></span>
              <div><p className="font-black">Sky AI Assistant</p><p className="text-xs text-indigo-100">Online · instant guidance</p></div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant"><X className="size-5" /></button>
          </div>
          <div className="p-5">
            <div className="rounded-2xl bg-slate-100 p-4 text-sm leading-6 text-slate-700 dark:bg-slate-800 dark:text-slate-200">{message}</div>
            <div className="mt-4 space-y-2">
              {prompts.map((prompt) => (
                <button key={prompt} type="button" onClick={() => answer(prompt)} className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-left text-sm font-bold text-slate-700 hover:border-indigo-300 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-200">
                  {prompt}<ChevronRight className="size-4" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      <button type="button" onClick={() => setOpen((value) => !value)} className="ml-auto flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-xl shadow-indigo-500/30" aria-label="Open AI assistant">
        {open ? <X className="size-5" /> : <Sparkles className="size-6" />}
      </button>
    </div>
  );
}

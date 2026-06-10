"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="grid min-h-[70vh] place-items-center bg-slate-50 px-5 dark:bg-slate-950">
      <div className="max-w-md text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-rose-100 text-rose-600 dark:bg-rose-500/15"><AlertTriangle className="size-8" /></span>
        <h1 className="mt-5 text-3xl font-black text-slate-950 dark:text-white">Something interrupted your journey</h1>
        <p className="mt-3 text-slate-500">Your reservation data is safe. Retry this step to continue.</p>
        <button type="button" onClick={reset} className="mt-6 inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 font-black text-white"><RefreshCw className="size-4" /> Try again</button>
      </div>
    </main>
  );
}

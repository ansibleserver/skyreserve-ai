export default function Loading() {
  return (
    <main className="min-h-screen animate-pulse bg-slate-50 px-5 py-12 dark:bg-slate-950 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="h-4 w-28 rounded bg-slate-200 dark:bg-slate-800" />
        <div className="mt-4 h-10 w-96 max-w-full rounded bg-slate-200 dark:bg-slate-800" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((item) => <div key={item} className="h-56 rounded-3xl bg-slate-200 dark:bg-slate-800" />)}
        </div>
      </div>
    </main>
  );
}

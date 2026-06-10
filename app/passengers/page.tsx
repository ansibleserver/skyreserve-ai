"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Save, UserPlus, UsersRound } from "lucide-react";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";
import { useReservationStore } from "@/store/reservation-store";

const passengerSchema = z.object({
  passengers: z.array(z.object({
    id: z.string(),
    title: z.string().min(1, "Required"),
    firstName: z.string().min(2, "Enter first name"),
    lastName: z.string().min(2, "Enter last name"),
    email: z.email("Enter a valid email"),
    phone: z.string().min(8, "Enter a valid phone"),
    dateOfBirth: z.string().min(1, "Required"),
    gender: z.string().min(1, "Required"),
    nationality: z.string().min(2, "Required"),
    documentNumber: z.string().min(5, "Enter a valid ID"),
    seatNumber: z.string().optional(),
  })).min(1),
});

type PassengerForm = z.infer<typeof passengerSchema>;

function blankPassenger(index: number, seat?: string) {
  return { id: `pax-${Date.now()}-${index}`, title: "", firstName: "", lastName: "", email: "", phone: "", dateOfBirth: "", gender: "", nationality: "Indian", documentNumber: "", seatNumber: seat };
}

export default function PassengersPage() {
  const router = useRouter();
  const search = useReservationStore((state) => state.search);
  const selectedSeats = useReservationStore((state) => state.selectedSeats);
  const currentPassengers = useReservationStore((state) => state.passengers);
  const savedPassengers = useReservationStore((state) => state.savedPassengers);
  const setPassengers = useReservationStore((state) => state.setPassengers);
  const addSavedPassenger = useReservationStore((state) => state.addSavedPassenger);
  const defaults = currentPassengers.length === search.passengers ? currentPassengers : Array.from({length:search.passengers},(_,index)=>blankPassenger(index,selectedSeats[index]));
  const { register, control, handleSubmit, reset, formState: { errors } } = useForm<PassengerForm>({ resolver: zodResolver(passengerSchema), defaultValues: { passengers: defaults } });
  const { fields } = useFieldArray({ control, name: "passengers" });

  function applySavedPassenger(index: number, savedIndex: number) {
    const next = fields.map((field, itemIndex) => itemIndex === index ? { ...savedPassengers[savedIndex], seatNumber: selectedSeats[itemIndex] } : { ...field, seatNumber: selectedSeats[itemIndex] });
    reset({ passengers: next });
  }

  function submit(data: PassengerForm) {
    const passengers = data.passengers.map((passenger,index)=>({...passenger,seatNumber:selectedSeats[index]}));
    setPassengers(passengers);
    passengers.forEach(addSavedPassenger);
    router.push("/checkout");
  }

  const input = "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-indigo-500/10";

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-10 dark:bg-slate-950 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/seats" className="inline-flex items-center gap-2 text-sm font-black text-slate-500 hover:text-indigo-600"><ArrowLeft className="size-4" /> Seat selection</Link>
        <div className="mt-6 flex items-start gap-4"><span className="grid size-12 place-items-center rounded-2xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15"><UsersRound className="size-6" /></span><div><p className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600">Passenger management</p><h1 className="mt-2 text-4xl font-black text-slate-950 dark:text-white">Who&apos;s travelling?</h1><p className="mt-2 text-slate-500">Add verified details for all {search.passengers} passengers.</p></div></div>
        <form onSubmit={handleSubmit(submit)} className="mt-8 space-y-6">
          {fields.map((field,index)=><section key={field.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5 dark:border-slate-800"><div><h2 className="text-lg font-black text-slate-950 dark:text-white">Passenger {index+1}</h2><p className="text-sm text-slate-500">Seat {selectedSeats[index] ?? "pending"}</p></div>{savedPassengers.length>0&&<select onChange={(event)=>event.target.value&&applySavedPassenger(index,Number(event.target.value))} defaultValue="" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold dark:border-slate-700 dark:bg-slate-950"><option value="">Use saved passenger</option>{savedPassengers.map((passenger,savedIndex)=><option key={passenger.id} value={savedIndex}>{passenger.firstName} {passenger.lastName}</option>)}</select>}</div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <label className="text-sm font-black text-slate-700 dark:text-slate-200">Title<select {...register(`passengers.${index}.title`)} className={input}><option value="">Select</option><option>Mr</option><option>Mrs</option><option>Ms</option><option>Dr</option></select></label>
              <label className="text-sm font-black text-slate-700 dark:text-slate-200">First name<input {...register(`passengers.${index}.firstName`)} className={input} />{errors.passengers?.[index]?.firstName&&<span className="mt-1 block text-xs text-rose-600">{errors.passengers[index].firstName.message}</span>}</label>
              <label className="text-sm font-black text-slate-700 dark:text-slate-200">Last name<input {...register(`passengers.${index}.lastName`)} className={input} /></label>
              <label className="text-sm font-black text-slate-700 dark:text-slate-200">Date of birth<input type="date" {...register(`passengers.${index}.dateOfBirth`)} className={input} /></label>
              <label className="text-sm font-black text-slate-700 dark:text-slate-200">Gender<select {...register(`passengers.${index}.gender`)} className={input}><option value="">Select</option><option>Female</option><option>Male</option><option>Non-binary</option><option>Prefer not to say</option></select></label>
              <label className="text-sm font-black text-slate-700 dark:text-slate-200">Nationality<input {...register(`passengers.${index}.nationality`)} className={input} /></label>
              <label className="text-sm font-black text-slate-700 dark:text-slate-200">Email<input type="email" {...register(`passengers.${index}.email`)} className={input} /></label>
              <label className="text-sm font-black text-slate-700 dark:text-slate-200">Phone<input type="tel" {...register(`passengers.${index}.phone`)} className={input} /></label>
              <label className="text-sm font-black text-slate-700 dark:text-slate-200">Passport / Govt ID<input {...register(`passengers.${index}.documentNumber`)} className={input} /></label>
            </div>
          </section>)}
          <div className="flex flex-col justify-between gap-4 rounded-3xl bg-slate-950 p-6 text-white sm:flex-row sm:items-center"><div className="flex items-center gap-3"><Save className="size-5 text-indigo-300" /><div><p className="font-black">Save passenger profiles</p><p className="text-sm text-slate-400">Details are securely remembered for faster future bookings.</p></div></div><button type="submit" className="flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-6 py-3 font-black"><UserPlus className="size-4" /> Continue to checkout <ArrowRight className="size-4" /></button></div>
        </form>
      </div>
    </main>
  );
}

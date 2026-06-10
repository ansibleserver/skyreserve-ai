"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { bookingTrendData, routeAnalytics } from "@/data/mock-database";

export function BookingTrendChart() {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={bookingTrendData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
          <defs><linearGradient id="bookingGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#4f46e5" stopOpacity={0.35}/><stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/></linearGradient></defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.35} />
          <XAxis dataKey="month" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: 16, border: "1px solid #e2e8f0", boxShadow: "0 12px 30px rgba(15,23,42,.12)" }} />
          <Area type="monotone" dataKey="bookings" stroke="#4f46e5" strokeWidth={3} fill="url(#bookingGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function RouteChart() {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={routeAnalytics} layout="vertical" margin={{ top: 10, right: 10, left: 5, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.35} horizontal={false} />
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="route" width={70} tick={{ fill: "#64748b", fontSize: 12, fontWeight: 700 }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: 16, border: "1px solid #e2e8f0" }} />
          <Bar dataKey="bookings" fill="#8b5cf6" radius={[0, 8, 8, 0]} barSize={24} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

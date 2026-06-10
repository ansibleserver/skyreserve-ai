import type { Metadata } from "next";
import { AiAssistant } from "@/components/ai-assistant";
import { AppShell } from "@/components/app-shell";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "SkyReserve AI | Intelligent Airline Reservations",
    template: "%s | SkyReserve AI",
  },
  description:
    "Enterprise airline reservations powered by intelligent travel planning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <AppShell>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
          <AiAssistant />
        </AppShell>
      </body>
    </html>
  );
}

# SkyReserve AI

Enterprise-grade airline reservation platform built with Next.js App Router,
TypeScript, Tailwind CSS, Zustand, React Hook Form, Zod, Recharts, jsPDF, and
QR code ticketing.

Developed by Dheeraj Pandey.

## Product Areas

- AI-assisted flight search and destination recommendations
- Flight intelligence, fare insights, delay risk, and live status
- Multi-passenger management with saved traveller profiles
- Dynamic seat maps and smart group seat recommendations
- Fare breakdown, coupons, and mock secure payments
- Booking confirmation, status tracking, and history
- QR boarding passes with downloadable PDF documents
- Responsive light and dark themes
- Airline operations dashboard with revenue, occupancy, routes, and trends

## Architecture

```text
app/          App Router pages, loading states, and error boundaries
components/   Shared product and UI components
data/         Realistic TypeScript mock database
features/     Feature-owned components for booking and administration
services/     Flight, booking, and PDF business logic
store/        Persisted Zustand reservation state
types/        Airline reservation domain models
```

## Development

```bash
npm install
npm run dev
```

## Quality Checks

```bash
npm run lint
npm run build
```

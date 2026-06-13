# The Standard

A personal operating system for becoming closer to Allah, physically stronger,
more disciplined, financially capable, and a better son, student, and man.

Built as a mobile-first, installable Progressive Web App with Next.js 15,
React, TypeScript, Tailwind CSS, and shadcn/ui primitives. All data is stored
locally in the browser via `localStorage` &mdash; no backend, no database, no
account required.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. For the
best experience, open it on your phone and use "Add to Home Screen" to install
it as a standalone app.

```bash
npm run build
npm run start
```

for a production build.

## Features

- **Dashboard** &mdash; Life Score ring (0-100), weekly/monthly score trends,
  prayer & habit completion, streaks, current bodyweight & lifts, category
  breakdown, and a 7-day score chart.
- **Daily Check-In** &mdash; Morning priorities/intentions and an evening
  reflection with yes/no accountability questions plus a "Future Self"
  free-write prompt.
- **Prayer Tracker** &mdash; Fajr through Isha, with daily/weekly/monthly
  consistency percentages and per-prayer streaks.
- **Habit Tracker** &mdash; Gym, Water, Sleep, Study, Skill Building, Family
  Time, Quran, Walking, Nutrition &mdash; with streaks and a
  weekly/monthly heatmap.
- **Strength Tracker** &mdash; Log Squat/Bench/Deadlift and bodyweight, view
  progress charts against your 5-year goals (230 / 150 / 250 kg), and track
  personal records automatically.
- **Life Score** &mdash; Automatically calculated 0-100 score each day:
  Faith (30) + Health (15) + Training (15) + Study (15) + Skill (10) +
  Family (15).
- **Weekly & Monthly Reviews** &mdash; Biggest win/mistake/lesson + next-week
  plan, plus a monthly radar chart of category balance and faith / health /
  financial / family / character scores.
- **Notifications** &mdash; Local browser notifications for Fajr, workout,
  study, and reflection reminders (configurable times).
- **Settings** &mdash; Adjust strength goals, manage notification schedule,
  export/import your data as JSON, or reset everything.

## Tech Stack

- Next.js 15 (App Router)
- React 19 + TypeScript
- Tailwind CSS + shadcn/ui (Radix primitives)
- Recharts for data visualization
- lucide-react for icons
- next-pwa for offline/installable support
- Browser `localStorage` for persistence (no database)

## Project Structure

```
src/
  app/                  # Routes (App Router)
    page.tsx            # Dashboard
    checkin/            # Daily check-in
    habits/             # Prayer + habit tracker
    strength/           # Strength tracker
    reviews/            # Weekly/monthly reviews
    settings/           # Settings
    layout.tsx          # Root layout, providers, fonts
    globals.css         # Theme tokens + glassmorphism utilities
  components/
    ui/                 # shadcn/ui primitives
    dashboard/          # Dashboard-specific components
    checkin/            # Morning/evening forms
    prayer/             # Prayer grid
    habits/             # Habit row, heatmap
    strength/           # Charts, goal cards, log dialog
    reviews/            # Weekly/monthly review forms + analytics
    settings/           # Notification, goals, data management
    layout/             # Bottom nav, page header, app initializer
  hooks/
    use-app-store.ts            # Global state (Context + localStorage)
    use-notification-scheduler.ts
  lib/
    date.ts             # Date key helpers
    score.ts            # Life Score calculation
    streaks.ts          # Streak calculations
    motivation.ts        # Daily reminders & question banks
    storage.ts          # localStorage persistence
    utils.ts            # cn() helper
  types/
    index.ts            # Core data model
public/
  manifest.json         # PWA manifest
  icons/                # App icons
```

## Data Model

All app state lives under a single `localStorage` key
(`the-standard:app-state`) as JSON:

```ts
{
  days: {
    "2026-06-12": {
      prayers: { fajr: true, zuhr: true, ... },
      habits: { gym: true, water: false, ... },
      morning: { priorities: [...], ... },
      evening: { prayedAll: true, ... },
      bodyweight: 91.2
    }
  },
  lifts: [{ id, date, lift, weightKg, reps }],
  bodyweights: [{ id, date, weightKg }],
  strengthGoals: { squat: 230, bench: 150, deadlift: 250 },
  weeklyReviews: { "2026-W24": {...} },
  monthlyReviews: { "2026-06": {...} },
  notifications: {...}
}
```

Use the Settings page to export this as a JSON backup or import it on another
device/browser.

## Life Score Formula

Each day's score (0-100) is the sum of six weighted categories:

| Category | Weight | Inputs |
|---|---|---|
| Faith | 30 | 50% prayer completion (5/5) + 50% Quran habit |
| Health | 15 | Water, Sleep, Nutrition habits |
| Training | 15 | Gym, Walking habits |
| Study | 15 | Study habit |
| Skill | 10 | Skill Building habit |
| Family | 15 | Family Time habit |

## License

Personal use project. Build it, customize it, make it yours.

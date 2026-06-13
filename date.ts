// ---------------------------------------------------------------------------
// Date helpers — all dates are stored as "YYYY-MM-DD" strings (local time)
// ---------------------------------------------------------------------------

export function toDateKey(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function todayKey(): string {
  return toDateKey(new Date());
}

export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(key: string, n: number): string {
  const d = parseDateKey(key);
  d.setDate(d.getDate() + n);
  return toDateKey(d);
}

export function formatDisplayDate(key: string): string {
  const d = parseDateKey(key);
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function formatFullDate(key: string): string {
  const d = parseDateKey(key);
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function isToday(key: string): boolean {
  return key === todayKey();
}

// ISO week key, e.g. "2026-W24"
export function getWeekKey(d: Date = new Date()): string {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = (date.getUTCDay() + 6) % 7; // Monday = 0
  date.setUTCDate(date.getUTCDate() - dayNum + 3);
  const firstThursday = new Date(Date.UTC(date.getUTCFullYear(), 0, 4));
  const week =
    1 +
    Math.round(
      ((date.getTime() - firstThursday.getTime()) / 86400000 -
        3 +
        ((firstThursday.getUTCDay() + 6) % 7)) /
        7
    );
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

export function getWeekKeyForDate(key: string): string {
  return getWeekKey(parseDateKey(key));
}

// Returns array of date keys for the 7 days of the week containing `key`,
// Monday through Sunday.
export function getWeekDates(key: string): string[] {
  const d = parseDateKey(key);
  const dayNum = (d.getDay() + 6) % 7; // Monday = 0
  const monday = new Date(d);
  monday.setDate(d.getDate() - dayNum);
  const dates: string[] = [];
  for (let i = 0; i < 7; i++) {
    const day = new Date(monday);
    day.setDate(monday.getDate() + i);
    dates.push(toDateKey(day));
  }
  return dates;
}

// Month key, e.g. "2026-06"
export function getMonthKey(key: string = todayKey()): string {
  return key.slice(0, 7);
}

export function getMonthLabel(monthKey: string): string {
  const [y, m] = monthKey.split("-").map(Number);
  const d = new Date(y, m - 1, 1);
  return d.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

// Returns all date keys in the given month that are <= today (if current month)
// or all days of the month otherwise.
export function getMonthDates(monthKey: string): string[] {
  const [y, m] = monthKey.split("-").map(Number);
  const daysInMonth = new Date(y, m, 0).getDate();
  const dates: string[] = [];
  for (let day = 1; day <= daysInMonth; day++) {
    dates.push(`${y}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`);
  }
  return dates;
}

export function getLastNDates(n: number, from: string = todayKey()): string[] {
  const dates: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    dates.push(addDays(from, -i));
  }
  return dates;
}

export function shortDayLabel(key: string): string {
  const d = parseDateKey(key);
  return d.toLocaleDateString("en-US", { weekday: "short" });
}

export function shortDateLabel(key: string): string {
  const d = parseDateKey(key);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

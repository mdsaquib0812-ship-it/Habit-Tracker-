import { AppState, DayEntry, PRAYER_KEYS, PrayerKey, HabitKey } from "@/types";
import { addDays, todayKey } from "@/lib/date";
import { calculateLifeScore } from "@/lib/score";

// ---------------------------------------------------------------------------
// Streak helpers
//
// A "day counts" toward a streak if its condition is satisfied. Today is
// allowed to be empty/incomplete without breaking the streak (it's still in
// progress), but yesterday and earlier must satisfy the condition.
// ---------------------------------------------------------------------------

function computeStreak(
  days: Record<string, DayEntry>,
  satisfies: (entry: DayEntry | undefined, dateKey: string) => boolean
): number {
  let streak = 0;
  let cursor = todayKey();
  let first = true;

  while (true) {
    const entry = days[cursor];
    const ok = satisfies(entry, cursor);

    if (ok) {
      streak++;
      cursor = addDays(cursor, -1);
      first = false;
      continue;
    }

    // Allow today to be incomplete without breaking the streak.
    if (first && !entry) {
      cursor = addDays(cursor, -1);
      first = false;
      continue;
    }

    break;
  }

  return streak;
}

// Overall life-score streak: any day with a score > 0 keeps the streak alive.
export function getLifeScoreStreak(state: AppState): number {
  return computeStreak(state.days, (entry) => {
    if (!entry) return false;
    return calculateLifeScore(entry).total > 0;
  });
}

// Prayer streak: all 5 prayers completed that day.
export function getPrayerStreak(state: AppState): number {
  return computeStreak(state.days, (entry) => {
    if (!entry) return false;
    return PRAYER_KEYS.every((k) => entry.prayers[k]);
  });
}

// Streak for a single prayer (e.g. never missing Fajr).
export function getSinglePrayerStreak(state: AppState, prayer: PrayerKey): number {
  return computeStreak(state.days, (entry) => {
    if (!entry) return false;
    return !!entry.prayers[prayer];
  });
}

// Streak for a single habit.
export function getHabitStreak(state: AppState, habit: HabitKey): number {
  return computeStreak(state.days, (entry) => {
    if (!entry) return false;
    return !!entry.habits[habit];
  });
}

// Check-in streak: both morning and evening check-ins completed.
export function getCheckInStreak(state: AppState): number {
  return computeStreak(state.days, (entry) => {
    if (!entry) return false;
    return !!entry.morning.completedAt && !!entry.evening.completedAt;
  });
}

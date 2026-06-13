import { AppState, APP_STATE_VERSION, emptyAppState } from "@/types";

const STORAGE_KEY = "the-standard:app-state";

export function loadAppState(): AppState {
  if (typeof window === "undefined") return emptyAppState();

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyAppState();

    const parsed = JSON.parse(raw) as Partial<AppState>;
    const base = emptyAppState();

    // Shallow-merge to tolerate schema additions between versions.
    return {
      ...base,
      ...parsed,
      version: APP_STATE_VERSION,
      days: { ...base.days, ...(parsed.days ?? {}) },
      lifts: parsed.lifts ?? base.lifts,
      bodyweights: parsed.bodyweights ?? base.bodyweights,
      strengthGoals: { ...base.strengthGoals, ...(parsed.strengthGoals ?? {}) },
      weeklyReviews: { ...base.weeklyReviews, ...(parsed.weeklyReviews ?? {}) },
      monthlyReviews: { ...base.monthlyReviews, ...(parsed.monthlyReviews ?? {}) },
      notifications: { ...base.notifications, ...(parsed.notifications ?? {}) },
    };
  } catch (err) {
    console.error("Failed to load app state, resetting.", err);
    return emptyAppState();
  }
}

export function saveAppState(state: AppState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error("Failed to save app state.", err);
  }
}

export function exportAppStateJSON(state: AppState): string {
  return JSON.stringify(state, null, 2);
}

export function importAppStateJSON(json: string): AppState {
  const parsed = JSON.parse(json) as Partial<AppState>;
  const base = emptyAppState();
  return {
    ...base,
    ...parsed,
    version: APP_STATE_VERSION,
    days: { ...base.days, ...(parsed.days ?? {}) },
    lifts: parsed.lifts ?? base.lifts,
    bodyweights: parsed.bodyweights ?? base.bodyweights,
    strengthGoals: { ...base.strengthGoals, ...(parsed.strengthGoals ?? {}) },
    weeklyReviews: { ...base.weeklyReviews, ...(parsed.weeklyReviews ?? {}) },
    monthlyReviews: { ...base.monthlyReviews, ...(parsed.monthlyReviews ?? {}) },
    notifications: { ...base.notifications, ...(parsed.notifications ?? {}) },
  };
}

export function clearAppState(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}

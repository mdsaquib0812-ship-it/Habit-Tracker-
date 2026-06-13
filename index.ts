// ---------------------------------------------------------------------------
// Core data model for The Standard
// ---------------------------------------------------------------------------

export type PrayerKey = "fajr" | "zuhr" | "asr" | "maghrib" | "isha";

export const PRAYER_KEYS: PrayerKey[] = ["fajr", "zuhr", "asr", "maghrib", "isha"];

export const PRAYER_LABELS: Record<PrayerKey, string> = {
  fajr: "Fajr",
  zuhr: "Zuhr",
  asr: "Asr",
  maghrib: "Maghrib",
  isha: "Isha",
};

export type HabitKey =
  | "gym"
  | "water"
  | "sleep"
  | "study"
  | "skill"
  | "family"
  | "quran"
  | "walking"
  | "nutrition";

export const HABIT_KEYS: HabitKey[] = [
  "gym",
  "water",
  "sleep",
  "study",
  "skill",
  "family",
  "quran",
  "walking",
  "nutrition",
];

export const HABIT_LABELS: Record<HabitKey, string> = {
  gym: "Gym",
  water: "Water",
  sleep: "Sleep",
  study: "Study",
  skill: "Skill Building",
  family: "Family Time",
  quran: "Quran",
  walking: "Walking",
  nutrition: "Nutrition",
};

// Maps each habit to the life-score category it contributes to.
export type ScoreCategory = "faith" | "health" | "training" | "study" | "skill" | "family";

export const HABIT_CATEGORY: Record<HabitKey, ScoreCategory> = {
  quran: "faith",
  gym: "training",
  walking: "training",
  water: "health",
  sleep: "health",
  nutrition: "health",
  study: "study",
  skill: "skill",
  family: "family",
};

export const SCORE_WEIGHTS: Record<ScoreCategory, number> = {
  faith: 30,
  health: 15,
  training: 15,
  study: 15,
  skill: 10,
  family: 15,
};

export const SCORE_CATEGORY_LABELS: Record<ScoreCategory, string> = {
  faith: "Faith",
  health: "Health",
  training: "Training",
  study: "Study",
  skill: "Skill",
  family: "Family",
};

// ---------------------------------------------------------------------------
// Morning / Evening check-in
// ---------------------------------------------------------------------------

export interface MorningCheckIn {
  priorities: [string, string, string];
  successDefinition: string;
  temptation: string;
  manType: string;
  completedAt: string | null; // ISO timestamp
}

export interface EveningCheckIn {
  prayedAll: boolean | null;
  trained: boolean | null;
  studiedOrWorked: boolean | null;
  createdMoreThanConsumed: boolean | null;
  madeParentsProud: boolean | null;
  movedCloserToGoals: boolean | null;
  futureSelfReflection: string;
  completedAt: string | null; // ISO timestamp
}

export function emptyMorningCheckIn(): MorningCheckIn {
  return {
    priorities: ["", "", ""],
    successDefinition: "",
    temptation: "",
    manType: "",
    completedAt: null,
  };
}

export function emptyEveningCheckIn(): EveningCheckIn {
  return {
    prayedAll: null,
    trained: null,
    studiedOrWorked: null,
    createdMoreThanConsumed: null,
    madeParentsProud: null,
    movedCloserToGoals: null,
    futureSelfReflection: "",
    completedAt: null,
  };
}

// ---------------------------------------------------------------------------
// Daily entry — one per calendar date (YYYY-MM-DD)
// ---------------------------------------------------------------------------

export interface DayEntry {
  date: string; // YYYY-MM-DD
  prayers: Record<PrayerKey, boolean>;
  habits: Record<HabitKey, boolean>;
  morning: MorningCheckIn;
  evening: EveningCheckIn;
  bodyweight?: number;
}

export function emptyDayEntry(date: string): DayEntry {
  const prayers = {} as Record<PrayerKey, boolean>;
  PRAYER_KEYS.forEach((k) => (prayers[k] = false));

  const habits = {} as Record<HabitKey, boolean>;
  HABIT_KEYS.forEach((k) => (habits[k] = false));

  return {
    date,
    prayers,
    habits,
    morning: emptyMorningCheckIn(),
    evening: emptyEveningCheckIn(),
  };
}

// ---------------------------------------------------------------------------
// Strength tracking
// ---------------------------------------------------------------------------

export type LiftKey = "squat" | "bench" | "deadlift";

export const LIFT_KEYS: LiftKey[] = ["squat", "bench", "deadlift"];

export const LIFT_LABELS: Record<LiftKey, string> = {
  squat: "Squat",
  bench: "Bench Press",
  deadlift: "Deadlift",
};

export interface LiftEntry {
  id: string;
  date: string; // YYYY-MM-DD
  lift: LiftKey;
  weightKg: number;
  reps: number;
  notes?: string;
}

export interface BodyweightEntry {
  id: string;
  date: string; // YYYY-MM-DD
  weightKg: number;
}

export interface StrengthGoals {
  squat: number;
  bench: number;
  deadlift: number;
}

export const DEFAULT_STRENGTH_GOALS: StrengthGoals = {
  squat: 230,
  bench: 150,
  deadlift: 250,
};

export const DEFAULT_CURRENT_LIFTS: Record<LiftKey, number> = {
  squat: 100,
  bench: 75,
  deadlift: 140,
};

export const DEFAULT_BODYWEIGHT_KG = 91.5;

// ---------------------------------------------------------------------------
// Weekly / Monthly reviews
// ---------------------------------------------------------------------------

export interface WeeklyReview {
  weekKey: string; // e.g. "2026-W24"
  biggestWin: string;
  biggestMistake: string;
  lessonLearned: string;
  improveNextWeek: string;
  completedAt: string | null;
}

export function emptyWeeklyReview(weekKey: string): WeeklyReview {
  return {
    weekKey,
    biggestWin: "",
    biggestMistake: "",
    lessonLearned: "",
    improveNextWeek: "",
    completedAt: null,
  };
}

export interface MonthlyReview {
  monthKey: string; // e.g. "2026-06"
  faithScore: number | null;
  healthScore: number | null;
  financialScore: number | null;
  familyScore: number | null;
  characterScore: number | null;
  notes: string;
  completedAt: string | null;
}

export function emptyMonthlyReview(monthKey: string): MonthlyReview {
  return {
    monthKey,
    faithScore: null,
    healthScore: null,
    financialScore: null,
    familyScore: null,
    characterScore: null,
    notes: "",
    completedAt: null,
  };
}

// ---------------------------------------------------------------------------
// Future self reflections
// ---------------------------------------------------------------------------

export interface FutureSelfEntry {
  date: string; // YYYY-MM-DD
  answer: string;
}

// ---------------------------------------------------------------------------
// Notification preferences
// ---------------------------------------------------------------------------

export interface NotificationSettings {
  enabled: boolean;
  fajrReminder: { enabled: boolean; time: string }; // time = "HH:MM"
  workoutReminder: { enabled: boolean; time: string };
  studyReminder: { enabled: boolean; time: string };
  reflectionReminder: { enabled: boolean; time: string };
}

export const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettings = {
  enabled: false,
  fajrReminder: { enabled: true, time: "04:30" },
  workoutReminder: { enabled: true, time: "05:30" },
  studyReminder: { enabled: true, time: "16:00" },
  reflectionReminder: { enabled: true, time: "21:30" },
};

// ---------------------------------------------------------------------------
// Root app state shape (persisted to localStorage)
// ---------------------------------------------------------------------------

export interface AppState {
  version: number;
  days: Record<string, DayEntry>; // keyed by date
  lifts: LiftEntry[];
  bodyweights: BodyweightEntry[];
  strengthGoals: StrengthGoals;
  weeklyReviews: Record<string, WeeklyReview>; // keyed by weekKey
  monthlyReviews: Record<string, MonthlyReview>; // keyed by monthKey
  notifications: NotificationSettings;
}

export const APP_STATE_VERSION = 1;

export function emptyAppState(): AppState {
  return {
    version: APP_STATE_VERSION,
    days: {},
    lifts: [],
    bodyweights: [],
    strengthGoals: { ...DEFAULT_STRENGTH_GOALS },
    weeklyReviews: {},
    monthlyReviews: {},
    notifications: { ...DEFAULT_NOTIFICATION_SETTINGS },
  };
}

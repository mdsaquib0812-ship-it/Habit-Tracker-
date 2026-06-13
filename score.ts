import {
  DayEntry,
  HABIT_CATEGORY,
  HABIT_KEYS,
  PRAYER_KEYS,
  SCORE_WEIGHTS,
  ScoreCategory,
} from "@/types";

// ---------------------------------------------------------------------------
// Life Score: 0-100, broken into weighted categories.
//
//   Faith    = 30  (Quran habit blended 50/50 with prayer completion)
//   Health   = 15  (water, sleep, nutrition)
//   Training = 15  (gym, walking)
//   Study    = 15  (study habit)
//   Skill    = 10  (skill-building habit)
//   Family   = 15  (family time habit)
// ---------------------------------------------------------------------------

const CATEGORY_HABITS: Record<ScoreCategory, (keyof typeof HABIT_CATEGORY)[]> = {
  faith: [],
  health: [],
  training: [],
  study: [],
  skill: [],
  family: [],
};

HABIT_KEYS.forEach((key) => {
  CATEGORY_HABITS[HABIT_CATEGORY[key]].push(key);
});

export interface CategoryScores {
  faith: number;
  health: number;
  training: number;
  study: number;
  skill: number;
  family: number;
}

export interface LifeScoreResult {
  total: number; // 0-100
  categories: CategoryScores;
  categoryPercent: CategoryScores; // 0-100 percent completion within category
  prayerCompletion: number; // 0-1
  habitCompletion: number; // 0-1
}

export function calculateLifeScore(entry: DayEntry | undefined): LifeScoreResult {
  const categories: CategoryScores = {
    faith: 0,
    health: 0,
    training: 0,
    study: 0,
    skill: 0,
    family: 0,
  };
  const categoryPercent: CategoryScores = {
    faith: 0,
    health: 0,
    training: 0,
    study: 0,
    skill: 0,
    family: 0,
  };

  if (!entry) {
    return {
      total: 0,
      categories,
      categoryPercent,
      prayerCompletion: 0,
      habitCompletion: 0,
    };
  }

  const prayersDone = PRAYER_KEYS.filter((k) => entry.prayers[k]).length;
  const prayerCompletion = prayersDone / PRAYER_KEYS.length;

  const totalHabits = HABIT_KEYS.length;
  const habitsDone = HABIT_KEYS.filter((k) => entry.habits[k]).length;
  const habitCompletion = totalHabits > 0 ? habitsDone / totalHabits : 0;

  (Object.keys(CATEGORY_HABITS) as ScoreCategory[]).forEach((cat) => {
    const habitsInCat = CATEGORY_HABITS[cat];
    let pct: number;

    if (habitsInCat.length === 0) {
      pct = 0;
    } else {
      const done = habitsInCat.filter((h) => entry.habits[h]).length;
      pct = done / habitsInCat.length;
    }

    if (cat === "faith") {
      // Blend: 50% prayer completion, 50% Quran habit completion
      pct = 0.5 * prayerCompletion + 0.5 * pct;
    }

    categoryPercent[cat] = Math.round(pct * 100);
    categories[cat] = Math.round(pct * SCORE_WEIGHTS[cat] * 10) / 10;
  });

  const total = Math.round(
    Object.values(categories).reduce((sum, v) => sum + v, 0)
  );

  return {
    total,
    categories,
    categoryPercent,
    prayerCompletion,
    habitCompletion,
  };
}

export function scoreColor(score: number): string {
  if (score >= 80) return "#8FA88A"; // sage
  if (score >= 50) return "#C9A876"; // gold
  return "#C1654A"; // clay
}

export function scoreLabel(score: number): string {
  if (score >= 80) return "Excellent";
  if (score >= 50) return "On track";
  return "Needs work";
}

export function averageScore(entries: (DayEntry | undefined)[]): number {
  const scores = entries
    .filter((e): e is DayEntry => !!e)
    .map((e) => calculateLifeScore(e).total);
  if (scores.length === 0) return 0;
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
}

// ---------------------------------------------------------------------------
// Daily motivation — rotates deterministically based on the date so the
// same message shows all day, but changes daily.
// ---------------------------------------------------------------------------

export const DAILY_REMINDERS: string[] = [
  "What happens if you make the inner shift today \u2014 and what happens if you don't?",
  "Discipline is choosing between what you want now and what you want most.",
  "Your parents are sacrificing for you right now. What are you sacrificing for them?",
  "Allah sees the effort, not just the result. Show up even when it's hard.",
  "Every rep, every prayer, every page of Quran is a deposit into the man you're becoming.",
  "You don't need to feel ready. You need to start.",
  "The standard is not perfection. The standard is showing up again after you fail.",
  "What will you settle for today \u2014 comfort, or growth?",
  "Strength, faith, and discipline are built in the same boring repetitions, day after day.",
  "Are you acting like the man you want to become, or the boy you're used to being?",
  "Small actions, repeated consistently, compound into a completely different life.",
  "If today repeats for the next 5 years, are you proud of where you'll end up?",
  "The version of you that has everything you want was built on days like today.",
  "Comfort is the enemy of the future you're trying to build.",
  "You are one decision away from a completely different trajectory.",
  "Nobody is coming to save you. That's not a curse \u2014 it's your freedom.",
  "Be the reason your parents can finally rest.",
  "Today is a vote for the kind of man you're becoming.",
  "The gap between who you are and who you want to be is closed by what you do today.",
  "Show up for Fajr like your future depends on it. It does.",
];

export function getDailyReminder(dateKey: string): string {
  // Deterministic hash from the date string.
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  return DAILY_REMINDERS[hash % DAILY_REMINDERS.length];
}

export const MORNING_QUESTIONS = [
  { key: "priority1", label: "What are my top 3 priorities today?", multi: true },
  { key: "successDefinition", label: "What would make today successful?" },
  { key: "temptation", label: "What temptation will try to waste my time today?" },
  { key: "manType", label: "What kind of man will I be today?" },
] as const;

export const EVENING_QUESTIONS = [
  { key: "prayedAll", label: "Did I pray all 5 prayers?" },
  { key: "trained", label: "Did I train today?" },
  { key: "studiedOrWorked", label: "Did I study or work today?" },
  { key: "createdMoreThanConsumed", label: "Did I create more than I consumed?" },
  { key: "madeParentsProud", label: "Did I make my parents proud today?" },
  { key: "movedCloserToGoals", label: "Did today's actions move me closer to my goals?" },
] as const;

export const FUTURE_SELF_PROMPT =
  "If I repeat today for the next 5 years, where will I end up?";

export const WEEKLY_REVIEW_QUESTIONS = [
  { key: "biggestWin", label: "Biggest win this week?" },
  { key: "biggestMistake", label: "Biggest mistake this week?" },
  { key: "lessonLearned", label: "Lesson learned?" },
  { key: "improveNextWeek", label: "What will I improve next week?" },
] as const;

export const MONTHLY_REVIEW_QUESTIONS = [
  { key: "faithScore", label: "Faith score (0-100)" },
  { key: "healthScore", label: "Health score (0-100)" },
  { key: "financialScore", label: "Financial score (0-100)" },
  { key: "familyScore", label: "Family score (0-100)" },
  { key: "characterScore", label: "Character score (0-100)" },
] as const;

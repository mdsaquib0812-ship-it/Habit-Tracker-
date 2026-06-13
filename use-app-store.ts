"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  AppState,
  DayEntry,
  EveningCheckIn,
  HabitKey,
  LiftEntry,
  MonthlyReview,
  MorningCheckIn,
  NotificationSettings,
  PrayerKey,
  StrengthGoals,
  WeeklyReview,
  emptyAppState,
  emptyDayEntry,
  emptyMonthlyReview,
  emptyWeeklyReview,
} from "@/types";
import { loadAppState, saveAppState } from "@/lib/storage";
import { todayKey } from "@/lib/date";

interface AppContextValue {
  state: AppState;
  loaded: boolean;
  getDay: (date: string) => DayEntry;
  togglePrayer: (date: string, prayer: PrayerKey) => void;
  toggleHabit: (date: string, habit: HabitKey) => void;
  updateMorning: (date: string, partial: Partial<MorningCheckIn>) => void;
  completeMorning: (date: string) => void;
  updateEvening: (date: string, partial: Partial<EveningCheckIn>) => void;
  completeEvening: (date: string) => void;
  setBodyweight: (date: string, weightKg: number) => void;
  addLiftEntry: (entry: Omit<LiftEntry, "id">) => void;
  removeLiftEntry: (id: string) => void;
  setStrengthGoals: (goals: StrengthGoals) => void;
  getWeeklyReview: (weekKey: string) => WeeklyReview;
  updateWeeklyReview: (weekKey: string, partial: Partial<WeeklyReview>) => void;
  getMonthlyReview: (monthKey: string) => MonthlyReview;
  updateMonthlyReview: (monthKey: string, partial: Partial<MonthlyReview>) => void;
  setNotificationSettings: (settings: NotificationSettings) => void;
  resetAllData: () => void;
  replaceState: (state: AppState) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => emptyAppState());
  const [loaded, setLoaded] = useState(false);
  const hydrated = useRef(false);

  // Load from localStorage on mount.
  useEffect(() => {
    const loadedState = loadAppState();
    setState(loadedState);
    setLoaded(true);
    hydrated.current = true;
  }, []);

  // Persist on every change (after initial hydration).
  useEffect(() => {
    if (!hydrated.current) return;
    saveAppState(state);
  }, [state]);

  const getDay = useCallback(
    (date: string): DayEntry => {
      return state.days[date] ?? emptyDayEntry(date);
    },
    [state.days]
  );

  const updateDay = useCallback(
    (date: string, updater: (entry: DayEntry) => DayEntry) => {
      setState((prev) => {
        const current = prev.days[date] ?? emptyDayEntry(date);
        const next = updater(current);
        return {
          ...prev,
          days: { ...prev.days, [date]: next },
        };
      });
    },
    []
  );

  const togglePrayer = useCallback(
    (date: string, prayer: PrayerKey) => {
      updateDay(date, (entry) => ({
        ...entry,
        prayers: { ...entry.prayers, [prayer]: !entry.prayers[prayer] },
      }));
    },
    [updateDay]
  );

  const toggleHabit = useCallback(
    (date: string, habit: HabitKey) => {
      updateDay(date, (entry) => ({
        ...entry,
        habits: { ...entry.habits, [habit]: !entry.habits[habit] },
      }));
    },
    [updateDay]
  );

  const updateMorning = useCallback(
    (date: string, partial: Partial<MorningCheckIn>) => {
      updateDay(date, (entry) => ({
        ...entry,
        morning: { ...entry.morning, ...partial },
      }));
    },
    [updateDay]
  );

  const completeMorning = useCallback(
    (date: string) => {
      updateDay(date, (entry) => ({
        ...entry,
        morning: { ...entry.morning, completedAt: new Date().toISOString() },
      }));
    },
    [updateDay]
  );

  const updateEvening = useCallback(
    (date: string, partial: Partial<EveningCheckIn>) => {
      updateDay(date, (entry) => ({
        ...entry,
        evening: { ...entry.evening, ...partial },
      }));
    },
    [updateDay]
  );

  const completeEvening = useCallback(
    (date: string) => {
      updateDay(date, (entry) => ({
        ...entry,
        evening: { ...entry.evening, completedAt: new Date().toISOString() },
      }));
    },
    [updateDay]
  );

  const setBodyweight = useCallback(
    (date: string, weightKg: number) => {
      updateDay(date, (entry) => ({ ...entry, bodyweight: weightKg }));
      setState((prev) => {
        const existingIdx = prev.bodyweights.findIndex((b) => b.date === date);
        const next = [...prev.bodyweights];
        if (existingIdx >= 0) {
          next[existingIdx] = { ...next[existingIdx], weightKg };
        } else {
          next.push({ id: `${date}-bw`, date, weightKg });
        }
        return { ...prev, bodyweights: next };
      });
    },
    [updateDay]
  );

  const addLiftEntry = useCallback((entry: Omit<LiftEntry, "id">) => {
    setState((prev) => {
      const id = `${entry.date}-${entry.lift}-${Date.now()}`;
      return { ...prev, lifts: [...prev.lifts, { ...entry, id }] };
    });
  }, []);

  const removeLiftEntry = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      lifts: prev.lifts.filter((l) => l.id !== id),
    }));
  }, []);

  const setStrengthGoals = useCallback((goals: StrengthGoals) => {
    setState((prev) => ({ ...prev, strengthGoals: goals }));
  }, []);

  const getWeeklyReview = useCallback(
    (weekKey: string): WeeklyReview => {
      return state.weeklyReviews[weekKey] ?? emptyWeeklyReview(weekKey);
    },
    [state.weeklyReviews]
  );

  const updateWeeklyReview = useCallback(
    (weekKey: string, partial: Partial<WeeklyReview>) => {
      setState((prev) => {
        const current = prev.weeklyReviews[weekKey] ?? emptyWeeklyReview(weekKey);
        return {
          ...prev,
          weeklyReviews: {
            ...prev.weeklyReviews,
            [weekKey]: { ...current, ...partial },
          },
        };
      });
    },
    []
  );

  const getMonthlyReview = useCallback(
    (monthKey: string): MonthlyReview => {
      return state.monthlyReviews[monthKey] ?? emptyMonthlyReview(monthKey);
    },
    [state.monthlyReviews]
  );

  const updateMonthlyReview = useCallback(
    (monthKey: string, partial: Partial<MonthlyReview>) => {
      setState((prev) => {
        const current = prev.monthlyReviews[monthKey] ?? emptyMonthlyReview(monthKey);
        return {
          ...prev,
          monthlyReviews: {
            ...prev.monthlyReviews,
            [monthKey]: { ...current, ...partial },
          },
        };
      });
    },
    []
  );

  const setNotificationSettings = useCallback((settings: NotificationSettings) => {
    setState((prev) => ({ ...prev, notifications: settings }));
  }, []);

  const resetAllData = useCallback(() => {
    setState(emptyAppState());
  }, []);

  const replaceState = useCallback((newState: AppState) => {
    setState(newState);
  }, []);

  const value: AppContextValue = {
    state,
    loaded,
    getDay,
    togglePrayer,
    toggleHabit,
    updateMorning,
    completeMorning,
    updateEvening,
    completeEvening,
    setBodyweight,
    addLiftEntry,
    removeLiftEntry,
    setStrengthGoals,
    getWeeklyReview,
    updateWeeklyReview,
    getMonthlyReview,
    updateMonthlyReview,
    setNotificationSettings,
    resetAllData,
    replaceState,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppStore(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppStore must be used within an AppProvider");
  }
  return ctx;
}

// Convenience re-export for components that just want "today".
export function useToday() {
  return todayKey();
}

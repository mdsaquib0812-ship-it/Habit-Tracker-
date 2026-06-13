"use client";

import { useEffect, useRef } from "react";
import { useAppStore } from "@/hooks/use-app-store";
import { NotificationSettings } from "@/types";

// ---------------------------------------------------------------------------
// Schedules local browser notifications for the four daily reminders based on
// the user's notification settings. Re-checks every 30 seconds; fires once
// per minute-of-day per reminder (tracked via a ref to avoid duplicate fires).
// ---------------------------------------------------------------------------

const REMINDER_MESSAGES: Record<keyof Omit<NotificationSettings, "enabled">, { title: string; body: string }> = {
  fajrReminder: {
    title: "Fajr \u2014 The Standard",
    body: "Wake up. This is the prayer that sets the tone for everything else today.",
  },
  workoutReminder: {
    title: "Workout \u2014 The Standard",
    body: "Time to train. Squat 230 / Bench 150 / Deadlift 250 is built one session at a time.",
  },
  studyReminder: {
    title: "Study \u2014 The Standard",
    body: "Deep work block. Create more than you consume today.",
  },
  reflectionReminder: {
    title: "Reflection \u2014 The Standard",
    body: "Evening check-in. Be honest about today \u2014 then plan tomorrow.",
  },
};

export function useNotificationScheduler() {
  const { state, loaded } = useAppStore();
  const firedToday = useRef<Set<string>>(new Set());
  const lastDate = useRef<string>("");

  useEffect(() => {
    if (!loaded) return;
    if (typeof window === "undefined" || !("Notification" in window)) return;

    const tick = () => {
      if (Notification.permission !== "granted") return;

      const now = new Date();
      const dateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

      // Reset fired-set at midnight.
      if (lastDate.current !== dateKey) {
        firedToday.current.clear();
        lastDate.current = dateKey;
      }

      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      const currentTime = `${hh}:${mm}`;

      (Object.keys(REMINDER_MESSAGES) as Array<keyof typeof REMINDER_MESSAGES>).forEach((key) => {
        const reminder = state.notifications[key];
        if (!reminder.enabled) return;
        if (reminder.time !== currentTime) return;

        const fireKey = `${dateKey}-${key}`;
        if (firedToday.current.has(fireKey)) return;

        firedToday.current.add(fireKey);
        const msg = REMINDER_MESSAGES[key];
        try {
          new Notification(msg.title, {
            body: msg.body,
            icon: "/icons/icon-192.png",
            badge: "/icons/icon-192.png",
          });
        } catch (err) {
          console.error("Failed to show notification", err);
        }
      });
    };

    tick();
    const interval = setInterval(tick, 30000);
    return () => clearInterval(interval);
  }, [state.notifications, loaded]);
}

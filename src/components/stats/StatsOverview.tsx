"use client";

import { HabitStatCard } from "./HabitStatCard";
import type { Habit } from "@/types";

interface StatsOverviewProps {
  habits: Habit[];
  isLoading: boolean;
}

export function StatsOverview({ habits, isLoading }: StatsOverviewProps) {
  if (isLoading) {
    return (
      <div className="text-center text-muted-foreground py-16">Loading…</div>
    );
  }

  if (habits.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-16">
        <p className="text-sm">No habits to show stats for.</p>
        <p className="text-sm mt-1">
          Go to{" "}
          <a href="/habits" className="underline text-primary">
            Habits
          </a>{" "}
          to add your first one.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {habits.map((habit) => (
        <HabitStatCard key={habit.id} habitId={habit.id} />
      ))}
    </div>
  );
}

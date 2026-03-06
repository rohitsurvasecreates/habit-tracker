"use client";

import { useState } from "react";
import { addMonths, subMonths, format } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MonthlyCalendar } from "./MonthlyCalendar";
import { useHabits } from "@/hooks/useHabits";
import { useCompletions } from "@/hooks/useCompletions";
import { getMonthRange } from "@/lib/date-utils";

export function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { habits, isLoading: habitsLoading } = useHabits();

  const { startDate, endDate } = getMonthRange(currentDate);
  const { completionMap, toggleCompletion } = useCompletions(startDate, endDate);

  const navigatePrev = () => setCurrentDate((d) => subMonths(d, 1));
  const navigateNext = () => setCurrentDate((d) => addMonths(d, 1));
  const navigateToday = () => setCurrentDate(new Date());

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" onClick={navigatePrev}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <h2 className="text-lg font-semibold min-w-[180px] text-center">
          {format(currentDate, "MMMM yyyy")}
        </h2>
        <Button variant="outline" size="icon" onClick={navigateNext}>
          <ChevronRight className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" onClick={navigateToday}>
          Today
        </Button>
      </div>

      {/* Habit legend */}
      {!habitsLoading && habits.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {habits.map((habit) => (
            <div key={habit.id} className="flex items-center gap-1.5 text-sm">
              <span
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: habit.color }}
              />
              <span className="text-muted-foreground">{habit.name}</span>
            </div>
          ))}
        </div>
      )}

      {/* Calendar */}
      {habitsLoading ? (
        <div className="flex items-center justify-center h-64 text-muted-foreground">
          Loading…
        </div>
      ) : (
        <MonthlyCalendar
          currentMonth={currentDate}
          completionMap={completionMap}
          habits={habits}
          onToggle={toggleCompletion}
        />
      )}

      {habits.length === 0 && !habitsLoading && (
        <div className="text-center text-muted-foreground mt-8">
          <p className="text-sm">No habits yet.</p>
          <p className="text-sm">
            Go to{" "}
            <a href="/habits" className="underline text-primary">
              Habits
            </a>{" "}
            to add your first one.
          </p>
        </div>
      )}
    </div>
  );
}

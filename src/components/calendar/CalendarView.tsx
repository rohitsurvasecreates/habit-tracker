"use client";

import { useState, useMemo } from "react";
import {
  addMonths,
  subMonths,
  addWeeks,
  subWeeks,
  startOfWeek,
  format,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MonthlyCalendar } from "./MonthlyCalendar";
import { WeeklyCalendar } from "./WeeklyCalendar";
import { useHabits } from "@/hooks/useHabits";
import { useCompletions } from "@/hooks/useCompletions";
import { getMonthRange, getWeekRange } from "@/lib/date-utils";

type ViewMode = "monthly" | "weekly";

export function CalendarView() {
  const [viewMode, setViewMode] = useState<ViewMode>("monthly");
  const [currentDate, setCurrentDate] = useState(new Date());
  const { habits, isLoading: habitsLoading } = useHabits();

  const weekStart = useMemo(
    () => startOfWeek(currentDate, { weekStartsOn: 1 }),
    [currentDate]
  );

  const { startDate, endDate } = useMemo(() => {
    return viewMode === "monthly"
      ? getMonthRange(currentDate)
      : getWeekRange(currentDate);
  }, [viewMode, currentDate, weekStart]);

  const { completionMap, toggleCompletion } = useCompletions(startDate, endDate);

  const navigatePrev = () => {
    setCurrentDate((d) =>
      viewMode === "monthly" ? subMonths(d, 1) : subWeeks(d, 1)
    );
  };

  const navigateNext = () => {
    setCurrentDate((d) =>
      viewMode === "monthly" ? addMonths(d, 1) : addWeeks(d, 1)
    );
  };

  const navigateToday = () => setCurrentDate(new Date());

  const title =
    viewMode === "monthly"
      ? format(currentDate, "MMMM yyyy")
      : `${format(weekStart, "MMM d")} – ${format(addWeeks(weekStart, 1), "d, yyyy")}`;

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={navigatePrev}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <h2 className="text-lg font-semibold min-w-[180px] text-center">
            {title}
          </h2>
          <Button variant="outline" size="icon" onClick={navigateNext}>
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={navigateToday}>
            Today
          </Button>
        </div>
        <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as ViewMode)}>
          <TabsList>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="weekly">Weekly</TabsTrigger>
          </TabsList>
        </Tabs>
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
      ) : viewMode === "monthly" ? (
        <MonthlyCalendar
          currentMonth={currentDate}
          completionMap={completionMap}
          habits={habits}
          onToggle={toggleCompletion}
        />
      ) : (
        <WeeklyCalendar
          weekStart={weekStart}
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

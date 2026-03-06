"use client";

import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
} from "date-fns";
import { CalendarDayCell } from "./CalendarDayCell";
import type { CompletionMap, Habit } from "@/types";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface MonthlyCalendarProps {
  currentMonth: Date;
  completionMap: CompletionMap;
  habits: Habit[];
  onToggle: (habitId: string, date: string, isCompleted: boolean) => void;
}

export function MonthlyCalendar({
  currentMonth,
  completionMap,
  habits,
  onToggle,
}: MonthlyCalendarProps) {
  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  // Monday-first: Sunday=0 becomes index 6, Mon=1 becomes index 0
  const firstDayIndex = (getDay(days[0]) + 6) % 7;

  return (
    <div>
      {/* Weekday headers */}
      <div className="grid grid-cols-7 mb-1">
        {WEEKDAYS.map((d) => (
          <div
            key={d}
            className="text-center text-xs font-medium font-mono uppercase text-muted-foreground py-1"
          >
            {d}
          </div>
        ))}
      </div>
      {/* Day grid */}
      <div className="grid grid-cols-7 gap-1">
        {/* Leading empty cells */}
        {Array.from({ length: firstDayIndex }).map((_, i) => (
          <div key={`empty-start-${i}`} />
        ))}
        {days.map((day) => {
          const dateStr = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;
          return (
            <CalendarDayCell
              key={dateStr}
              date={day}
              currentMonth={currentMonth}
              completedHabitIds={completionMap[dateStr] || []}
              habits={habits}
              onToggle={onToggle}
            />
          );
        })}
      </div>
    </div>
  );
}

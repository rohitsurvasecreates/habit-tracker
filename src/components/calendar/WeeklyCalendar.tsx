"use client";

import { eachDayOfInterval, addDays, format, isToday } from "date-fns";
import { DayPopover } from "./DayPopover";
import { HabitDot } from "./HabitDot";
import { cn } from "@/lib/utils";
import type { CompletionMap, Habit } from "@/types";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface WeeklyCalendarProps {
  weekStart: Date;
  completionMap: CompletionMap;
  habits: Habit[];
  onToggle: (habitId: string, date: string, isCompleted: boolean) => void;
}

export function WeeklyCalendar({
  weekStart,
  completionMap,
  habits,
  onToggle,
}: WeeklyCalendarProps) {
  const days = eachDayOfInterval({
    start: weekStart,
    end: addDays(weekStart, 6),
  });

  return (
    <div className="grid grid-cols-7 gap-1">
      {days.map((day, i) => {
        const dateStr = format(day, "yyyy-MM-dd");
        const completedIds = completionMap[dateStr] || [];
        const completedHabits = habits.filter((h) => completedIds.includes(h.id));
        const today = isToday(day);
        const isFuture = day > new Date() && !today;

        return (
          <DayPopover
            key={dateStr}
            date={day}
            habits={habits}
            completedHabitIds={completedIds}
            onToggle={onToggle}
          >
            <div
              className={cn(
                "min-h-[140px] p-2 border border-border/40 rounded-md cursor-pointer",
                "hover:bg-muted/50 transition-colors flex flex-col gap-1",
                today && "ring-2 ring-primary ring-offset-1",
                isFuture && "opacity-50"
              )}
            >
              <div className="text-center">
                <p className="text-xs text-muted-foreground">{WEEKDAYS[i]}</p>
                <p
                  className={cn(
                    "text-sm font-semibold w-7 h-7 mx-auto flex items-center justify-center rounded-full",
                    today && "bg-primary text-primary-foreground"
                  )}
                >
                  {day.getDate()}
                </p>
              </div>
              <div className="flex flex-col gap-1 mt-1">
                {completedHabits.map((habit) => (
                  <div
                    key={habit.id}
                    className="flex items-center gap-1.5 text-xs"
                  >
                    <HabitDot color={habit.color} label={habit.name} />
                    <span className="truncate text-[11px]">{habit.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </DayPopover>
        );
      })}
    </div>
  );
}

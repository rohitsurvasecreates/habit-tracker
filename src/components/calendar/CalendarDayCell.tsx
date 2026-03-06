"use client";

import { isToday, isSameMonth } from "date-fns";
import { cn } from "@/lib/utils";
import { HabitDot } from "./HabitDot";
import { DayPopover } from "./DayPopover";
import type { Habit } from "@/types";

interface CalendarDayCellProps {
  date: Date;
  currentMonth: Date;
  completedHabitIds: string[];
  habits: Habit[];
  onToggle: (habitId: string, date: string, isCompleted: boolean) => void;
}

export function CalendarDayCell({
  date,
  currentMonth,
  completedHabitIds,
  habits,
  onToggle,
}: CalendarDayCellProps) {
  const today = isToday(date);
  const inMonth = isSameMonth(date, currentMonth);
  const MAX_DOTS = 6;
  const visibleHabits = habits.filter((h) => completedHabitIds.includes(h.id));
  const overflow = visibleHabits.length - MAX_DOTS;

  return (
    <DayPopover
      date={date}
      habits={habits}
      completedHabitIds={completedHabitIds}
      onToggle={onToggle}
    >
      <div
        className={cn(
          "relative min-h-[72px] p-1.5 border border-border/40 rounded-md cursor-pointer select-none",
          "hover:bg-muted/50 transition-colors",
          !inMonth && "opacity-35",
          today && "ring-2 ring-primary ring-offset-1"
        )}
      >
        <span
          className={cn(
            "block text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full mb-1",
            today && "bg-primary text-primary-foreground"
          )}
        >
          {date.getDate()}
        </span>
        <div className="flex flex-wrap gap-0.5">
          {visibleHabits.slice(0, MAX_DOTS).map((habit) => (
            <HabitDot key={habit.id} color={habit.color} label={habit.name} />
          ))}
          {overflow > 0 && (
            <span className="text-[9px] text-muted-foreground leading-none self-end">
              +{overflow}
            </span>
          )}
        </div>
      </div>
    </DayPopover>
  );
}

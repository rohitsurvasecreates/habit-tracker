"use client";

import { format, isToday } from "date-fns";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Check } from "lucide-react";
import type { Habit } from "@/types";

interface DayPopoverProps {
  date: Date;
  habits: Habit[];
  completedHabitIds: string[];
  onToggle: (habitId: string, date: string, isCompleted: boolean) => void;
  children: React.ReactNode;
}

export function DayPopover({
  date,
  habits,
  completedHabitIds,
  onToggle,
  children,
}: DayPopoverProps) {
  const dateStr = format(date, "yyyy-MM-dd");
  const isFuture = date > new Date() && !isToday(date);

  return (
    <Popover>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent className="w-56 p-2" side="right" align="start">
        <p className="text-sm font-semibold px-2 py-1 mb-1">
          {format(date, "MMMM d, yyyy")}
        </p>
        {habits.length === 0 ? (
          <p className="text-xs text-muted-foreground px-2 py-1">
            No habits yet. Add one from the Habits page.
          </p>
        ) : (
          <ul className="space-y-0.5">
            {habits.map((habit) => {
              const completed = completedHabitIds.includes(habit.id);
              return (
                <li key={habit.id}>
                  <button
                    disabled={isFuture}
                    onClick={() => onToggle(habit.id, dateStr, completed)}
                    className="w-full flex items-center gap-2 px-2 py-1.5 rounded hover:bg-muted transition-colors text-sm disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <span
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: habit.color }}
                    />
                    <span className="flex-1 text-left truncate">{habit.name}</span>
                    {completed && (
                      <Check className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </PopoverContent>
    </Popover>
  );
}

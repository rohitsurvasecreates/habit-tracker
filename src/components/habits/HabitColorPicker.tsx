"use client";

import { cn } from "@/lib/utils";
import { HABIT_COLORS } from "@/lib/constants";
import { Check } from "lucide-react";

interface HabitColorPickerProps {
  value: string;
  onChange: (color: string) => void;
}

export function HabitColorPicker({ value, onChange }: HabitColorPickerProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {HABIT_COLORS.map((c) => (
        <button
          key={c.value}
          type="button"
          aria-label={c.name}
          onClick={() => onChange(c.value)}
          className={cn(
            "w-7 h-7 rounded-full flex items-center justify-center transition-transform hover:scale-110",
            value === c.value && "ring-2 ring-offset-2 ring-foreground scale-110"
          )}
          style={{ backgroundColor: c.value }}
        >
          {value === c.value && <Check className="w-3.5 h-3.5 text-white drop-shadow" />}
        </button>
      ))}
    </div>
  );
}

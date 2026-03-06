"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface HabitDotProps {
  color: string;
  label: string;
}

export function HabitDot({ color, label }: HabitDotProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          className="inline-block w-2.5 h-2.5 rounded-full flex-shrink-0"
          style={{ backgroundColor: color }}
          aria-label={label}
        />
      </TooltipTrigger>
      <TooltipContent side="top">
        <p className="text-xs">{label}</p>
      </TooltipContent>
    </Tooltip>
  );
}

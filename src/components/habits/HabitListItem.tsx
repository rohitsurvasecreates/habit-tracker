"use client";

import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Habit } from "@/types";

interface HabitListItemProps {
  habit: Habit;
  onEdit: () => void;
  onDelete: () => void;
}

export function HabitListItem({ habit, onEdit, onDelete }: HabitListItemProps) {
  return (
    <div className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-muted/50 transition-colors group">
      <span
        className="w-4 h-4 rounded-full flex-shrink-0"
        style={{ backgroundColor: habit.color }}
      />
      <span className="flex-1 font-medium text-sm">{habit.name}</span>
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={onEdit}
          aria-label="Edit habit"
        >
          <Pencil className="h-3.5 w-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-destructive hover:text-destructive"
          onClick={onDelete}
          aria-label="Delete habit"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}

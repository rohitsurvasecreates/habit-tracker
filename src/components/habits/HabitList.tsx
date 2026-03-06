"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HabitListItem } from "./HabitListItem";
import { HabitFormDialog } from "./HabitFormDialog";
import { DeleteHabitAlert } from "./DeleteHabitAlert";
import { useHabits } from "@/hooks/useHabits";
import type { Habit } from "@/types";

export function HabitList() {
  const { habits, isLoading, createHabit, updateHabit, deleteHabit } = useHabits();
  const [formOpen, setFormOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | undefined>(undefined);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletingHabit, setDeletingHabit] = useState<Habit | null>(null);

  const handleEdit = (habit: Habit) => {
    setEditingHabit(habit);
    setFormOpen(true);
  };

  const handleDeleteRequest = (habit: Habit) => {
    setDeletingHabit(habit);
    setDeleteOpen(true);
  };

  const handleSave = async (name: string, color: string) => {
    if (editingHabit) {
      await updateHabit(editingHabit.id, { name, color });
    } else {
      await createHabit(name, color);
    }
    setEditingHabit(undefined);
  };

  const handleConfirmDelete = async () => {
    if (!deletingHabit) return;
    await deleteHabit(deletingHabit.id);
    setDeleteOpen(false);
    setDeletingHabit(null);
  };

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-base">Your Habits</CardTitle>
          <Button
            size="sm"
            onClick={() => {
              setEditingHabit(undefined);
              setFormOpen(true);
            }}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Habit
          </Button>
        </CardHeader>
        <CardContent className="pt-0">
          {isLoading ? (
            <div className="text-sm text-muted-foreground py-4 text-center">
              Loading…
            </div>
          ) : habits.length === 0 ? (
            <div className="text-sm text-muted-foreground py-8 text-center">
              <p>No habits yet.</p>
              <p className="mt-1">Click &ldquo;Add Habit&rdquo; to get started.</p>
            </div>
          ) : (
            <div className="divide-y divide-border/40">
              {habits.map((habit) => (
                <HabitListItem
                  key={habit.id}
                  habit={habit}
                  onEdit={() => handleEdit(habit)}
                  onDelete={() => handleDeleteRequest(habit)}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <HabitFormDialog
        open={formOpen}
        onOpenChange={(o) => {
          setFormOpen(o);
          if (!o) setEditingHabit(undefined);
        }}
        habit={editingHabit}
        onSave={handleSave}
      />

      <DeleteHabitAlert
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        habit={deletingHabit}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}

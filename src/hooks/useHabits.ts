"use client";

import { useState, useEffect, useCallback } from "react";
import type { Habit } from "@/types";

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHabits = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/habits");
      if (!res.ok) throw new Error("Failed to fetch habits");
      const data = await res.json();
      setHabits(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHabits();
  }, [fetchHabits]);

  const createHabit = async (name: string, color: string): Promise<Habit> => {
    const res = await fetch("/api/habits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, color }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Failed to create habit");
    }
    const habit = await res.json();
    await fetchHabits();
    return habit;
  };

  const updateHabit = async (
    id: string,
    data: { name?: string; color?: string }
  ): Promise<Habit> => {
    const res = await fetch(`/api/habits/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Failed to update habit");
    }
    const habit = await res.json();
    await fetchHabits();
    return habit;
  };

  const deleteHabit = async (id: string): Promise<void> => {
    const res = await fetch(`/api/habits/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Failed to delete habit");
    }
    await fetchHabits();
  };

  return { habits, isLoading, error, refetch: fetchHabits, createHabit, updateHabit, deleteHabit };
}

"use client";

import { useState, useEffect, useCallback } from "react";
import type { CompletionMap, HabitCompletion } from "@/types";

export function useCompletions(startDate: string, endDate: string) {
  const [completionMap, setCompletionMap] = useState<CompletionMap>({});
  const [isLoading, setIsLoading] = useState(true);

  const fetchCompletions = useCallback(async () => {
    if (!startDate || !endDate) return;
    try {
      setIsLoading(true);
      const res = await fetch(
        `/api/completions?startDate=${startDate}&endDate=${endDate}`
      );
      if (!res.ok) throw new Error("Failed to fetch completions");
      const data: HabitCompletion[] = await res.json();

      const map: CompletionMap = {};
      for (const c of data) {
        if (!map[c.date]) map[c.date] = [];
        map[c.date].push(c.habitId);
      }
      setCompletionMap(map);
    } catch {
      setCompletionMap({});
    } finally {
      setIsLoading(false);
    }
  }, [startDate, endDate]);

  useEffect(() => {
    fetchCompletions();
  }, [fetchCompletions]);

  const toggleCompletion = async (
    habitId: string,
    date: string,
    isCurrentlyCompleted: boolean
  ) => {
    // Optimistic update
    setCompletionMap((prev) => {
      const next = { ...prev };
      if (isCurrentlyCompleted) {
        next[date] = (next[date] || []).filter((id) => id !== habitId);
        if (next[date].length === 0) delete next[date];
      } else {
        next[date] = [...(next[date] || []), habitId];
      }
      return next;
    });

    try {
      const method = isCurrentlyCompleted ? "DELETE" : "POST";
      const res = await fetch(`/api/completions/${habitId}/${date}`, { method });
      if (!res.ok) throw new Error("Toggle failed");
    } catch {
      // Revert on error
      setCompletionMap((prev) => {
        const next = { ...prev };
        if (isCurrentlyCompleted) {
          next[date] = [...(next[date] || []), habitId];
        } else {
          next[date] = (next[date] || []).filter((id) => id !== habitId);
          if (next[date].length === 0) delete next[date];
        }
        return next;
      });
    }
  };

  return { completionMap, isLoading, toggleCompletion, refetch: fetchCompletions };
}

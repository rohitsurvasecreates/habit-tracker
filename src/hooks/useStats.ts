"use client";

import { useState, useEffect } from "react";
import type { HabitStats } from "@/types";

export function useStats(habitId: string) {
  const [stats, setStats] = useState<HabitStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!habitId) return;
    let cancelled = false;

    const fetchStats = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`/api/stats/${habitId}`);
        if (!res.ok) throw new Error("Failed to fetch stats");
        const data = await res.json();
        if (!cancelled) setStats(data);
      } catch (err) {
        if (!cancelled)
          setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    fetchStats();
    return () => {
      cancelled = true;
    };
  }, [habitId]);

  return { stats, isLoading, error };
}

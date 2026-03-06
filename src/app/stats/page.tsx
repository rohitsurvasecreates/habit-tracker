"use client";

import { StatsOverview } from "@/components/stats/StatsOverview";
import { useHabits } from "@/hooks/useHabits";

export default function StatsPage() {
  const { habits, isLoading } = useHabits();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Statistics</h1>
      <StatsOverview habits={habits} isLoading={isLoading} />
    </div>
  );
}

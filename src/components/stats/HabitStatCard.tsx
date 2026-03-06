"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CompletionRingChart } from "./CompletionRingChart";
import { StreakBadge } from "./StreakBadge";
import { useStats } from "@/hooks/useStats";

interface HabitStatCardProps {
  habitId: string;
}

export function HabitStatCard({ habitId }: HabitStatCardProps) {
  const { stats, isLoading } = useStats(habitId);

  if (isLoading || !stats) {
    return (
      <Card className="animate-pulse">
        <CardContent className="h-40" />
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2 flex flex-row items-center gap-2">
        <span
          className="w-3.5 h-3.5 rounded-full flex-shrink-0"
          style={{ backgroundColor: stats.habitColor }}
        />
        <h3 className="font-semibold text-sm leading-none">{stats.habitName}</h3>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Ring + streaks row */}
        <div className="flex items-center gap-4">
          <CompletionRingChart
            percentage={stats.completionRate30Days}
            color={stats.habitColor}
          />
          <div className="space-y-1">
            <StreakBadge
              current={stats.currentStreak}
              longest={stats.longestStreak}
            />
            <p className="text-xs text-muted-foreground">
              {stats.totalCompletions} total completions
            </p>
          </div>
        </div>
        {/* Progress bar */}
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Last 30 days</span>
            <span>{stats.completionRate30Days}%</span>
          </div>
          <Progress value={stats.completionRate30Days} className="h-2" />
        </div>
      </CardContent>
    </Card>
  );
}

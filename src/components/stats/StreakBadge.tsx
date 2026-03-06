"use client";

interface StreakBadgeProps {
  current: number;
  longest: number;
}

export function StreakBadge({ current, longest }: StreakBadgeProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-1.5">
        <span className="text-lg">🔥</span>
        <div>
          <p className="text-2xl font-bold leading-none">{current}</p>
          <p className="text-xs text-muted-foreground">day streak</p>
        </div>
      </div>
      <div className="w-px h-8 bg-border" />
      <div>
        <p className="text-lg font-semibold leading-none">{longest}</p>
        <p className="text-xs text-muted-foreground">best streak</p>
      </div>
    </div>
  );
}

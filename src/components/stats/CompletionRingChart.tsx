"use client";

interface CompletionRingChartProps {
  percentage: number;
  color: string;
  size?: number;
  strokeWidth?: number;
}

export function CompletionRingChart({
  percentage,
  color,
  size = 84,
  strokeWidth = 9,
}: CompletionRingChartProps) {
  const clampedPct = Math.min(100, Math.max(0, percentage));
  const r = (size - strokeWidth) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * r;
  const dashOffset = circumference - (clampedPct / 100) * circumference;

  return (
    <svg
      width={size}
      height={size}
      role="img"
      aria-label={`Completion rate: ${clampedPct}%`}
      className="rotate-[-90deg]"
    >
      {/* Background ring */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        className="text-muted"
      />
      {/* Foreground arc */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        className="transition-all duration-700"
      />
      {/* Center label — counter-rotate to keep text upright */}
      <text
        x={cx}
        y={cy}
        dominantBaseline="middle"
        textAnchor="middle"
        fontSize={size / 5}
        fontWeight="600"
        fill="currentColor"
        className="rotate-90 text-foreground"
        transform={`rotate(90, ${cx}, ${cy})`}
      >
        {clampedPct}%
      </text>
    </svg>
  );
}

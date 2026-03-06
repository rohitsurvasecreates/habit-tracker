import {
  differenceInCalendarDays,
  parseISO,
  subDays,
  format,
} from "date-fns";

export function calculateStreaks(
  completedDates: string[],
  today: Date = new Date()
): { currentStreak: number; longestStreak: number } {
  if (completedDates.length === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  const todayStr = format(today, "yyyy-MM-dd");
  const yesterdayStr = format(subDays(today, 1), "yyyy-MM-dd");

  // Sort descending
  const descSorted = [...completedDates].sort((a, b) => (a > b ? -1 : 1));

  // Current streak
  let currentStreak = 0;
  const mostRecent = descSorted[0];
  if (mostRecent === todayStr || mostRecent === yesterdayStr) {
    let expected = parseISO(mostRecent);
    for (const dateStr of descSorted) {
      const date = parseISO(dateStr);
      const diff = differenceInCalendarDays(expected, date);
      if (diff === 0) {
        currentStreak++;
        expected = subDays(date, 1);
      } else {
        break;
      }
    }
  }

  // Longest streak
  const ascSorted = [...completedDates].sort();
  if (ascSorted.length === 1) {
    return { currentStreak: currentStreak || 1, longestStreak: 1 };
  }
  let longest = 1;
  let current = 1;
  for (let i = 1; i < ascSorted.length; i++) {
    const prev = parseISO(ascSorted[i - 1]);
    const curr = parseISO(ascSorted[i]);
    if (differenceInCalendarDays(curr, prev) === 1) {
      current++;
      if (current > longest) longest = current;
    } else {
      current = 1;
    }
  }

  return { currentStreak, longestStreak: longest };
}

export function completionRate(
  completedDates: string[],
  days: number,
  today: Date = new Date()
): number {
  const start = format(subDays(today, days - 1), "yyyy-MM-dd");
  const todayStr = format(today, "yyyy-MM-dd");
  const inRange = completedDates.filter(
    (d) => d >= start && d <= todayStr
  ).length;
  return Math.round((inRange / days) * 100);
}

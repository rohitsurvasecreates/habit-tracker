export interface Habit {
  id: string;
  name: string;
  color: string;
  createdAt: string;
  updatedAt: string;
}

export interface HabitCompletion {
  id: string;
  habitId: string;
  date: string;
  completedAt: string;
}

export interface HabitStats {
  habitId: string;
  habitName: string;
  habitColor: string;
  currentStreak: number;
  longestStreak: number;
  completionRate30Days: number;
  totalCompletions: number;
}

// Maps "YYYY-MM-DD" -> array of habit IDs completed on that day
export type CompletionMap = Record<string, string[]>;

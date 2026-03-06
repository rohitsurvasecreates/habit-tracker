import { HabitList } from "@/components/habits/HabitList";

export const metadata = { title: "Habits — Habit Tracker" };

export default function HabitsPage() {
  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold mb-6">Manage Habits</h1>
      <HabitList />
    </div>
  );
}

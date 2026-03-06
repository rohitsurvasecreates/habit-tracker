import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { calculateStreaks, completionRate } from "@/lib/streak";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ habitId: string }> }
) {
  try {
    const { habitId } = await params;

    const habit = await prisma.habit.findUnique({ where: { id: habitId } });
    if (!habit) {
      return NextResponse.json({ error: "Habit not found" }, { status: 404 });
    }

    const completions = await prisma.habitCompletion.findMany({
      where: { habitId },
      orderBy: { date: "asc" },
      select: { date: true },
    });

    const dates = completions.map((c) => c.date);
    const { currentStreak, longestStreak } = calculateStreaks(dates);
    const completionRate30Days = completionRate(dates, 30);

    return NextResponse.json({
      habitId,
      habitName: habit.name,
      habitColor: habit.color,
      currentStreak,
      longestStreak,
      completionRate30Days,
      totalCompletions: dates.length,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}

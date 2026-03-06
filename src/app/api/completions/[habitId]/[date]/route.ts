import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ habitId: string; date: string }> }
) {
  try {
    const { habitId, date } = await params;

    const habit = await prisma.habit.findUnique({ where: { id: habitId } });
    if (!habit) {
      return NextResponse.json({ error: "Habit not found" }, { status: 404 });
    }

    const completion = await prisma.habitCompletion.upsert({
      where: { habitId_date: { habitId, date } },
      create: { habitId, date },
      update: {},
    });

    return NextResponse.json(completion, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to mark completion" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ habitId: string; date: string }> }
) {
  try {
    const { habitId, date } = await params;

    await prisma.habitCompletion.delete({
      where: { habitId_date: { habitId, date } },
    });

    return NextResponse.json({ message: "Removed" });
  } catch {
    return NextResponse.json(
      { error: "Failed to remove completion" },
      { status: 500 }
    );
  }
}

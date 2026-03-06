import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const habits = await prisma.habit.findMany({
      orderBy: { createdAt: "asc" },
    });
    return NextResponse.json(habits);
  } catch {
    return NextResponse.json({ error: "Failed to fetch habits" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, color } = body;

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }
    if (!color || typeof color !== "string") {
      return NextResponse.json({ error: "Color is required" }, { status: 400 });
    }

    const habit = await prisma.habit.create({
      data: { name: name.trim(), color },
    });
    return NextResponse.json(habit, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create habit" }, { status: 500 });
  }
}

import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const metas = await prisma.meta.findMany({
      include: {
        user: true,
      },
    });
    return NextResponse.json(metas);
  } catch (error) {
    console.error("Error fetching metas:", error);
    return NextResponse.json(
      { error: "Failed to fetch metas" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, current = 0, target, userId } = body;

    if (!type || !target || !userId) {
      return NextResponse.json(
        { error: "Type, target, and userId are required" },
        { status: 400 }
      );
    }

    if (!["HEALTH", "TREE"].includes(type)) {
      return NextResponse.json(
        { error: "Type must be HEALTH or TREE" },
        { status: 400 }
      );
    }

    const meta = await prisma.meta.create({
      data: {
        type,
        current,
        target,
        userId,
      },
      include: {
        user: true,
      },
    });

    return NextResponse.json(meta, { status: 201 });
  } catch (error) {
    console.error("Error creating meta:", error);
    return NextResponse.json(
      { error: "Failed to create meta" },
      { status: 500 }
    );
  }
}

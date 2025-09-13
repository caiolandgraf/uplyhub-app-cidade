import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const coupons = await prisma.coupon.findMany({
      where: {
        isActive: true,
        validUntil: {
          gte: new Date(),
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return NextResponse.json(coupons);
  } catch (error) {
    console.error("Error fetching coupons:", error);
    return NextResponse.json(
      { error: "Failed to fetch coupons" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, description, discount, validUntil, coinsCost = 0 } = body;

    if (!name || !discount || !validUntil) {
      return NextResponse.json(
        { error: "Name, discount, and validUntil are required" },
        { status: 400 }
      );
    }

    const coupon = await prisma.coupon.create({
      data: {
        name,
        description,
        discount,
        validUntil: new Date(validUntil),
        coinsCost,
      },
    });

    return NextResponse.json(coupon, { status: 201 });
  } catch (error) {
    console.error("Error creating coupon:", error);
    return NextResponse.json(
      { error: "Failed to create coupon" },
      { status: 500 }
    );
  }
}

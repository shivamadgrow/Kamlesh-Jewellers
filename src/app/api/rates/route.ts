import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminFromRequest } from "@/lib/auth";

export async function GET() {
  const rates = await prisma.metalRate.findMany({
    orderBy: { metalKey: "asc" },
  });
  return NextResponse.json({ rates });
}

export async function POST(req: NextRequest) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  if (!Array.isArray(body.rates)) {
    return NextResponse.json({ error: "Invalid rates array" }, { status: 400 });
  }

  for (const r of body.rates) {
    const perGram = Number(r.ratePerGram);
    if (!r.metalKey || !Number.isFinite(perGram) || perGram <= 0) continue;
    await prisma.metalRate.update({
      where: { metalKey: String(r.metalKey) },
      data: {
        ratePerGram: perGram,
        ratePer10Gram: Math.round(perGram * 10),
        source: "MANUAL",
      },
    });
  }

  const rates = await prisma.metalRate.findMany({
    orderBy: { metalKey: "asc" },
  });
  return NextResponse.json({ rates });
}

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  try {
    const { event } = await req.json();
    if (event === "whatsapp") {
      await prisma.product.updateMany({
        where: { slug },
        data: { whatsappClicks: { increment: 1 } },
      });
    } else {
      await prisma.product.updateMany({
        where: { slug },
        data: { viewCount: { increment: 1 } },
      });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}

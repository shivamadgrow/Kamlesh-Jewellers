import { NextRequest, NextResponse } from "next/server";
import { getAdminFromRequest } from "@/lib/auth";
import { syncLiveMetalRates } from "@/lib/rates";

export async function POST(req: NextRequest) {
  const admin = await getAdminFromRequest(req);
  const cronSecret = req.headers.get("x-cron-secret");
  const expectedSecret = process.env.CRON_SECRET || "snj-cron-secret-2026";

  if (!admin && cronSecret !== expectedSecret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rates = await syncLiveMetalRates("API");
  return NextResponse.json({ ok: true, rates });
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const secret = searchParams.get("secret") || req.headers.get("authorization")?.replace("Bearer ", "");
  const expectedSecret = process.env.CRON_SECRET || "snj-cron-secret-2026";

  if (secret !== expectedSecret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rates = await syncLiveMetalRates("AUTO");
  return NextResponse.json({ ok: true, syncedAt: new Date().toISOString(), rates });
}

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  checkRateLimit,
  getAdminFromRequest,
  sanitizeText,
  verifySameOrigin,
} from "@/lib/auth";
import { sendLeadNotifications } from "@/lib/notifications";

export async function GET(req: NextRequest) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const format = searchParams.get("format");
  const type = searchParams.get("type");

  const leads = await prisma.lead.findMany({
    where: type && type !== "ALL" ? { type } : undefined,
    orderBy: { createdAt: "desc" },
  });

  if (format === "csv") {
    const header = [
      "ID",
      "Type",
      "Name",
      "Phone",
      "Email",
      "Status",
      "MetalPreference",
      "Budget",
      "Occasion",
      "PiercingType",
      "PreferredDate",
      "PreferredTime",
      "Message",
      "CreatedAt",
    ];
    const escape = (val: string) =>
      `"${String(val || "").replace(/"/g, '""')}"`;
    const rows = leads.map((l) =>
      [
        l.id,
        l.type,
        l.name,
        l.phone,
        l.email,
        l.status,
        l.metalPreference,
        l.budgetRange,
        l.occasion,
        l.piercingType,
        l.preferredDate,
        l.preferredTime,
        l.message,
        l.createdAt.toISOString(),
      ]
        .map(escape)
        .join(",")
    );
    const csv = [header.join(","), ...rows].join("\n");
    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="shreenathji-jewellers-leads.csv"`,
      },
    });
  }

  return NextResponse.json({ leads });
}

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  }

  const ip = req.headers.get("x-forwarded-for") || "local";
  if (!checkRateLimit(`lead:${ip}`, 15, 60_000)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const type = sanitizeText(body.type || "CONTACT", 40);
    const name = sanitizeText(body.name, 120);
    const phone = sanitizeText(body.phone, 40);

    if (!name || (!phone && type !== "NEWSLETTER")) {
      return NextResponse.json(
        { error: "Name and phone number are required." },
        { status: 400 }
      );
    }

    const lead = await prisma.lead.create({
      data: {
        type,
        name,
        phone: phone || "N/A",
        email: sanitizeText(body.email, 160),
        message: sanitizeText(body.message, 2000),
        metalPreference: sanitizeText(body.metalPreference, 120),
        budgetRange: sanitizeText(body.budgetRange, 120),
        occasion: sanitizeText(body.occasion, 120),
        piercingType: sanitizeText(body.piercingType, 120),
        preferredDate: sanitizeText(body.preferredDate, 40),
        preferredTime: sanitizeText(body.preferredTime, 40),
        referenceImage: sanitizeText(body.referenceImage, 400),
        productSlug: sanitizeText(body.productSlug, 160),
      },
    });

    // Fire-and-forget email / WhatsApp API notification if configured
    sendLeadNotifications(lead).catch(() => {});

    return NextResponse.json({ lead }, { status: 201 });
  } catch (err) {
    console.error("Create lead error:", err);
    return NextResponse.json(
      { error: "Failed to save enquiry" },
      { status: 500 }
    );
  }
}

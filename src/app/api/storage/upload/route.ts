export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { getStorage, decodeTicket } from "@/lib/storage";

/**
 * PUT /api/storage/upload?token=…
 * Local-driver upload endpoint. The token is an HMAC-signed, short-lived
 * ticket issued by an authorized API route (order photos / KYC documents);
 * the ticket is re-verified here before any byte is stored. Upload size is
 * capped at 10 MB, matching the app-wide file limit.
 */
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

export async function PUT(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  if (!token) {
    return NextResponse.json(
      { ok: false, error: { code: "VALIDATION", messageFa: "توکن آپلود موجود نیست." } },
      { status: 400 }
    );
  }
  const ticket = decodeTicket(token);
  if (!ticket) {
    return NextResponse.json(
      { ok: false, error: { code: "UNAUTHORIZED", messageFa: "توکن آپلود نامعتبر یا منقضی است." } },
      { status: 401 }
    );
  }

  const contentType = req.headers.get("content-type") ?? "application/octet-stream";
  const data = Buffer.from(await req.arrayBuffer());
  if (data.length === 0 || data.length > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { ok: false, error: { code: "VALIDATION", messageFa: "حجم فایل باید بین ۱ بایت تا ۱۰ مگابایت باشد." } },
      { status: 400 }
    );
  }

  const storage = await getStorage();
  const { sizeBytes } = await storage.putObject(ticket.key, data, contentType);
  return NextResponse.json({ ok: true, data: { objectKey: ticket.key, sizeBytes } });
}

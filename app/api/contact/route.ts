import { NextResponse } from "next/server";
import { guard, readJson } from "@/lib/api-guard";
import { SERVICES } from "@/lib/content";
import { SITE } from "@/lib/site";
import { CONTACT_LIMITS as LIMIT, EMAIL_RE, PHONE_RE } from "@/lib/validation";

type Body = {
  nama?: string;
  email?: string;
  telepon?: string;
  layanan?: string;
  anggaran?: string;
  pesan?: string;
};

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Terima brief dari formulir kontak, validasi server-side, lalu kirim via Resend/webhook bila dikonfigurasi. */
export async function POST(req: Request) {
  const blocked = guard(req, "contact", 4, 60_000);
  if (blocked) return blocked;

  const body = await readJson<Body>(req, 16 * 1024);
  if (!body) {
    return NextResponse.json(
      { delivered: false, error: "invalid_body", message: "Permintaan tidak valid." },
      { status: 400 },
    );
  }

  const nama = (body.nama ?? "").trim();
  const email = (body.email ?? "").trim();
  const telepon = (body.telepon ?? "").trim();
  const layanan = (body.layanan ?? "").trim();
  const anggaran = (body.anggaran ?? "").trim().slice(0, 60);
  const pesan = (body.pesan ?? "").trim();

  const errors: Record<string, string> = {};
  if (!nama || nama.length > LIMIT.nama) errors.nama = "Nama wajib diisi (maks 64 karakter).";
  if (!EMAIL_RE.test(email)) errors.email = "Format email belum benar.";
  if (!PHONE_RE.test(telepon)) errors.telepon = "Nomor WhatsApp tidak valid.";
  if (!SERVICES.some((s) => s.title === layanan)) errors.layanan = "Layanan tidak valid.";
  if (!pesan || pesan.length > LIMIT.pesan) errors.pesan = "Kebutuhan wajib diisi (maks 1000 karakter).";
  if (Object.keys(errors).length) {
    return NextResponse.json(
      { delivered: false, error: "validation", errors, message: "Periksa kembali isian formulir." },
      { status: 422 },
    );
  }

  const subject = `Brief proyek - ${nama} (${layanan})`;
  const lines = [
    `Nama    : ${nama}`,
    `Email   : ${email}`,
    `Telepon : ${telepon}`,
    `Layanan : ${layanan}`,
    `Anggaran: ${anggaran}`,
    "",
    "Kebutuhan:",
    pesan,
  ];

  const resendKey = process.env.RESEND_API_KEY;
  const webhook = process.env.CONTACT_WEBHOOK_URL;

  try {
    if (resendKey) {
      const from = process.env.CONTACT_FROM ?? `Nutaraline <noreply@nutaraline.co.id>`;
      const to = process.env.CONTACT_TO ?? SITE.email;
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: email,
          subject,
          text: lines.join("\n"),
          html: `<pre style="font-family:monospace;white-space:pre-wrap">${esc(lines.join("\n"))}</pre>`,
        }),
        signal: AbortSignal.timeout(10000),
      });
      if (!r.ok) {
        return NextResponse.json(
          { delivered: false, error: "send_failed", message: "Gagal mengirim pesan. Coba lagi atau kirim email langsung." },
          { status: 502 },
        );
      }
      return NextResponse.json({ delivered: true, channel: "email" });
    }

    if (webhook) {
      const r = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama, email, telepon, layanan, anggaran, pesan }),
        signal: AbortSignal.timeout(10000),
      });
      if (!r.ok) {
        return NextResponse.json(
          { delivered: false, error: "send_failed", message: "Gagal mengirim pesan. Coba lagi atau kirim email langsung." },
          { status: 502 },
        );
      }
      return NextResponse.json({ delivered: true, channel: "webhook" });
    }

    // Server pengiriman belum dikonfigurasi: client akan membuka mailto sebagai fallback.
    return NextResponse.json({ delivered: false, reason: "not_configured" });
  } catch (err) {
    console.error("[api:contact]", err);
    return NextResponse.json(
      { delivered: false, error: "network", message: "Koneksi gagal. Coba lagi atau kirim email langsung." },
      { status: 502 },
    );
  }
}

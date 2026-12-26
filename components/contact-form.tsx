"use client";

import { useMemo, useState, type FormEvent } from "react";
import { SERVICES as SERVICE_LIST } from "@/lib/content";
import { SITE } from "@/lib/site";

/** daftar layanan ikut satu sumber konten + opsi netral di akhir */
const SERVICES = [...SERVICE_LIST.map((s) => s.title), "Belum tahu, butuh saran"];

const BUDGETS = [
  "Di bawah Rp 5 juta",
  "Rp 5–25 juta",
  "Rp 25–75 juta",
  "Rp 75–200 juta",
  "Di atas Rp 200 juta",
  "Belum ditentukan",
];

/** batas & pola validasi — satu tempat, dipakai untuk pesan dan atribut input */
const LIMIT = { nama: 64, telepon: 14, pesan: 1000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
/** 08 + 8..12 digit → total 10 sampai 14 karakter */
const TELP_RE = /^08\d{8,12}$/;

type Fields = {
  nama: string;
  email: string;
  telepon: string;
  layanan: string;
  anggaran: string;
  pesan: string;
};

const EMPTY: Fields = {
  nama: "",
  email: "",
  telepon: "",
  layanan: SERVICES[0],
  anggaran: BUDGETS[0],
  pesan: "",
};

type Errors = Partial<Record<keyof Fields, string>>;

function validate(v: Fields): Errors {
  const e: Errors = {};
  const nama = v.nama.trim();
  if (!nama) e.nama = "Nama wajib diisi.";
  else if (nama.length > LIMIT.nama) e.nama = `Maksimal ${LIMIT.nama} karakter.`;

  const email = v.email.trim();
  if (!email) e.email = "Email wajib diisi.";
  else if (!EMAIL_RE.test(email)) e.email = "Format email belum benar, contoh: nama@perusahaan.com";

  const telp = v.telepon.trim();
  if (!telp) e.telepon = "Nomor WhatsApp wajib diisi.";
  else if (!TELP_RE.test(telp))
    e.telepon = `Diawali 08, hanya angka, ${LIMIT.telepon} karakter maksimal.`;

  const pesan = v.pesan.trim();
  if (!pesan) e.pesan = "Ceritakan kebutuhan Anda dulu.";
  else if (pesan.length > LIMIT.pesan) e.pesan = `Maksimal ${LIMIT.pesan} karakter.`;

  return e;
}

/** Form brief: validasi realtime di klien, lalu dirangkai jadi email. */
export default function ContactForm() {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [notice, setNotice] = useState<"" | "sent" | "long">("");

  const errors = useMemo(() => validate(values), [values]);

  /* batas dipaksakan di kode, bukan hanya lewat atribut maxLength —
     supaya tetap aman untuk paste, autofill, atau isian program */
  const CAP: Partial<Record<keyof Fields, number>> = {
    nama: LIMIT.nama,
    telepon: LIMIT.telepon,
    pesan: LIMIT.pesan,
  };

  const set = (key: keyof Fields) => (raw: string) => {
    let value = key === "telepon" ? raw.replace(/\D/g, "") : raw;
    const cap = CAP[key];
    if (cap) value = value.slice(0, cap);
    setValues((v) => ({ ...v, [key]: value }));
    setTouched((t) => ({ ...t, [key]: true }));
    setNotice("");
  };

  const showError = (key: keyof Fields) => (touched[key] ? errors[key] : undefined);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({ nama: true, email: true, telepon: true, pesan: true });
    if (Object.keys(errors).length > 0) return;

    const get = (k: keyof Fields) => values[k].trim();
    const subject = `Brief proyek — ${get("nama")} (${get("layanan")})`;
    const body = [
      `Nama    : ${get("nama")}`,
      `Email   : ${get("email")}`,
      `Telepon : ${get("telepon")}`,
      `Layanan : ${get("layanan")}`,
      `Anggaran: ${get("anggaran")}`,
      "",
      "Kebutuhan:",
      get("pesan"),
    ].join("\n");

    const href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    /* sebagian klien email memotong URL mailto yang terlalu panjang */
    if (href.length > 2000) {
      setNotice("long");
      return;
    }
    window.location.href = href;
    setNotice("sent");
  };

  const sisaPesan = LIMIT.pesan - values.pesan.length;

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="row2">
        <label className="field">
          <span>Nama</span>
          <input
            name="nama"
            required
            maxLength={LIMIT.nama}
            autoComplete="name"
            placeholder="Nama lengkap"
            value={values.nama}
            aria-invalid={Boolean(showError("nama"))}
            aria-describedby={showError("nama") ? "nama-err" : undefined}
            onChange={(e) => set("nama")(e.target.value)}
          />
          {showError("nama") && (
            <em className="err" id="nama-err" role="alert">
              {showError("nama")}
            </em>
          )}
        </label>

        <label className="field">
          <span>Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="nama@perusahaan.com"
            value={values.email}
            aria-invalid={Boolean(showError("email"))}
            aria-describedby={showError("email") ? "email-err" : undefined}
            onChange={(e) => set("email")(e.target.value)}
          />
          {showError("email") && (
            <em className="err" id="email-err" role="alert">
              {showError("email")}
            </em>
          )}
        </label>
      </div>

      <div className="row2">
        <label className="field">
          <span>Telepon / WhatsApp</span>
          <input
            name="telepon"
            inputMode="numeric"
            required
            maxLength={LIMIT.telepon}
            placeholder="08xx xxxx xxxx"
            value={values.telepon}
            aria-invalid={Boolean(showError("telepon"))}
            aria-describedby={showError("telepon") ? "telepon-err" : undefined}
            onChange={(e) => set("telepon")(e.target.value)}
          />
          {showError("telepon") && (
            <em className="err" id="telepon-err" role="alert">
              {showError("telepon")}
            </em>
          )}
        </label>

        <label className="field">
          <span>Layanan</span>
          <select
            name="layanan"
            value={values.layanan}
            onChange={(e) => set("layanan")(e.target.value)}
          >
            {SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="field">
        <span>Perkiraan anggaran</span>
        <select
          name="anggaran"
          value={values.anggaran}
          onChange={(e) => set("anggaran")(e.target.value)}
        >
          {BUDGETS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </label>

      <label className="field field--full">
        <span>Kebutuhan</span>
        <textarea
          name="pesan"
          required
          maxLength={LIMIT.pesan}
          placeholder="Masalah yang mau diselesaikan, tenggat, dan sistem yang sudah ada."
          value={values.pesan}
          aria-invalid={Boolean(showError("pesan"))}
          aria-describedby={showError("pesan") ? "pesan-err" : undefined}
          onChange={(e) => set("pesan")(e.target.value)}
        />
        <em className={sisaPesan <= 50 ? "count warn" : "count"}>
          {values.pesan.length}/{LIMIT.pesan}
        </em>
        {showError("pesan") && (
          <em className="err" id="pesan-err" role="alert">
            {showError("pesan")}
          </em>
        )}
      </label>

      <button className="send" type="submit">
        Konsultasi Sekarang <span aria-hidden="true">→</span>
      </button>
      <p className="send-ok" role="status">
        {notice === "sent" && (
          <>
            Klien email Anda sedang dibuka — tekan kirim di sana. Jika tidak
            terbuka, kirim langsung ke{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </>
        )}
        {notice === "long" &&
          `Pesan terlalu panjang untuk dibuka lewat tautan email — persingkat atau kirim langsung ke ${SITE.email}.`}
      </p>
    </form>
  );
}

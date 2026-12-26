import { waLink } from "@/lib/site";

/**
 * Tombol tetap kanan-bawah: jalur cepat ke WhatsApp untuk yang tidak mau
 * mengisi formulir. Gaya menyatu dengan bar — panel gelap, garis biru tipis,
 * huruf kecil kapital; hanya ikonnya yang berwarna.
 */
export function WhatsAppFab() {
  return (
    <a
      className="wa"
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Butuh bantuan? Chat via WhatsApp"
    >
      <span className="wa-ico" aria-hidden="true">
        <svg viewBox="0 0 24 24" role="presentation" focusable="false">
          <path d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.2-1.4A9.9 9.9 0 1 0 12 2Zm0 18.1a8.1 8.1 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.1 8.1 0 1 1 12 20.1Z" />
          <path d="M17.4 14.1c-.3-.2-1.7-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1a8 8 0 0 1-3.6-3.2c-.3-.5.3-.5.8-1.4.1-.2 0-.4 0-.5l-.9-2.2c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.8 4.2 1.7.7 2.4.8 3.3.7.5-.1 1.6-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.2-.3-.3-.6-.4Z" />
        </svg>
      </span>
      <span className="wa-txt">
        <span>Butuh bantuan?</span>
        <b>Chat WhatsApp</b>
      </span>
    </a>
  );
}

/** Tombol mengambang grup Telegram — gaya sama dengan WhatsAppFab, khusus /gateway/** */
export default function TelegramFab() {
  return (
    <a
      className="wa"
      href="https://t.me/nutaraline"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Butuh bantuan? Chat via Telegram"
    >
      <span className="wa-ico" aria-hidden="true">
        <svg viewBox="0 0 24 24" role="presentation" focusable="false">
          <path d="M21.9 4.3 2.6 11.8c-1 .4-1 1.4-.1 1.7l4.8 1.5 1.8 5.7c.3.8.9 1 1.6.5l2.6-1.9 4.8 3.5c.9.5 1.6.2 1.8-.9l3.3-15.6c.3-1.2-.5-1.8-1.3-1.5ZM8.9 14.4l9.4-5.9c.4-.3.8-.1.5.2l-7.8 7.1-.3 3.1-1.8-4.5Z" />
        </svg>
      </span>
      <span className="wa-txt">
        <span>Butuh bantuan?</span>
        <b>Chat Telegram</b>
      </span>
    </a>
  );
}

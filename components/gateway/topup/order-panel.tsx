import { ORDER_STATE_LABEL, type Order } from "./types";

const fmt = (n: number) => n.toLocaleString("id-ID");

function formatExpiry(value: number | string): string {
  const d =
    typeof value === "number"
      ? new Date(value * 1000)
      : new Date(value);
  return d.toLocaleString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "short",
    timeZone: "Asia/Jakarta",
  });
}

/** Panel status pesanan QRIS: referensi, total, batas waktu, QR, status. */
export default function OrderPanel({
  order,
  qrUrl,
  orderMsg,
  onReset,
}: {
  order: Order;
  qrUrl: string;
  orderMsg: string;
  onReset: () => void;
}) {
  const total = order.payable_idr ?? order.amount_idr;
  const terminal = ["expired", "cancelled"].includes(order.status ?? "");

  return (
    <div className="gw-topup-order" role="status" aria-live="polite">
      <h3>{ORDER_STATE_LABEL[order.status ?? "creating"] ?? "Pesanan"}</h3>
      <p>
        Referensi: <code>{order.id}</code> · Total{" "}
        {typeof total === "number" ? `Rp ${fmt(total)}` : "—"}
      </p>
      {order.expires_at && (
        <p className="gw-topup-hint">
          Bayar sebelum {formatExpiry(order.expires_at)} WIB.
        </p>
      )}
      {qrUrl && order.status === "pending" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="gw-topup-qr"
          src={qrUrl}
          alt="QRIS pembayaran"
          width={220}
          height={220}
        />
      )}
      {order.status === "pending" && (
        <p className="gw-topup-hint">
          Pindai QRIS dengan aplikasi bank atau e-wallet. Status diperbarui otomatis.
        </p>
      )}
      {order.status === "approved" && (
        <p className="gw-topup-hint">Saldo atau paket sudah diterapkan ke akun Anda.</p>
      )}
      {terminal && <p className="gw-topup-hint is-error">{orderMsg}</p>}
      <button type="button" className="gw-topup-reset" onClick={onReset}>
        Buat pesanan baru
      </button>
    </div>
  );
}

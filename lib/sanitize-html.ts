/**
 * Sanitasi HTML statis (snapshot dokumentasi/TOS) sebagai defense-in-depth.
 * Konten berasal dari repo (bukan input pengguna), tetapi tetap dibersihkan:
 * elemen aktif, handler inline, dan URL javascript: dibuang sebelum render.
 */
export function sanitizeHtml(html: string): string {
  return html
    // elemen aktif & pembungkus berbahaya
    .replace(/<(script|style|iframe|object|embed|form|noscript)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<\/?(script|style|iframe|object|embed|form|noscript)\b[^>]*>/gi, "")
    // atribut event handler inline (onclick=, onerror=, ...)
    .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    // URL javascript: / data: pada href/src
    .replace(
      /\s+(href|src|xlink:href)\s*=\s*(?:"\s*(?:javascript|data|vbscript):[^"]*"|'\s*(?:javascript|data|vbscript):[^']*')/gi,
      "",
    );
}

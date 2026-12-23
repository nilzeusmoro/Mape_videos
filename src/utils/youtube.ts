const ID = /^[\w-]{11}$/;

/** Acepta una URL de YouTube (watch, youtu.be, embed, shorts, live) o el ID suelto. */
export function extraerIdYoutube(entrada: string): string | null {
  const texto = entrada.trim();
  if (ID.test(texto)) return texto;
  try {
    const url = new URL(texto);
    const host = url.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = url.pathname.slice(1).split("/")[0];
      return ID.test(id) ? id : null;
    }
    if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
      const v = url.searchParams.get("v");
      if (v && ID.test(v)) return v;
      const m = url.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{11})/);
      if (m) return m[1];
    }
  } catch {
    /* no era una URL */
  }
  return null;
}

/** Miniatura oficial de YouTube (4:3 con barras: `object-fit: cover` las recorta). */
export const miniaturaYoutube = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export const enlaceYoutube = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export type ProblemaVideo = "no-existe" | "formato" | "red";

/**
 * Cuando un <video> falla, el navegador no distingue "no existe" de "formato no compatible".
 * Lo averiguamos pidiendo el archivo: el servidor de Vite devuelve index.html (200, text/html)
 * cuando la ruta no existe, así que además del estado miramos el tipo de contenido.
 */
export async function diagnosticarVideo(
  url: string,
  pedir: typeof fetch = (...args) => fetch(...args),
): Promise<ProblemaVideo> {
  try {
    const respuesta = await pedir(url, { method: "HEAD" });
    const tipo = respuesta.headers.get("content-type") ?? "";
    if (!respuesta.ok || tipo.includes("text/html")) return "no-existe";
    return "formato";
  } catch {
    return "red";
  }
}

export function mensajeProblemaVideo(problema: ProblemaVideo, url: string): string {
  const archivo = url.split("/").pop() ?? url;
  switch (problema) {
    case "no-existe":
      return `No se encontró el archivo. Cópialo a public/videos/ con el nombre exacto «${archivo}» y recarga la página.`;
    case "formato":
      return (
        "El archivo existe, pero el navegador no puede reproducirlo (códec no compatible). Conviértelo a MP4 con H.264 + AAC, por ejemplo: ffmpeg -i original.mp4 -c:v libx264 -c:a aac -movflags +faststart " +
        archivo
      );
    case "red":
      return "No se pudo comprobar el archivo de video. Revisa que el servidor (npm run dev) siga en marcha.";
  }
}

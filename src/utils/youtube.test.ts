import { describe, expect, it } from "vitest";
import { enlaceYoutube, extraerIdYoutube, miniaturaYoutube } from "./youtube";

const ID = "eOVyoZJXwIU";

describe("extraerIdYoutube", () => {
  it.each([
    [`https://www.youtube.com/watch?v=${ID}`, "watch"],
    [`https://www.youtube.com/watch?v=${ID}&list=PL_W3ZerKhPdBK7hoCKnJGUDnbQgMmQqZo`, "watch con lista"],
    [`https://youtu.be/${ID}?si=abc`, "youtu.be"],
    [`https://www.youtube.com/embed/${ID}`, "embed"],
    [`https://www.youtube.com/shorts/${ID}`, "shorts"],
    [`https://www.youtube-nocookie.com/embed/${ID}`, "nocookie"],
    [ID, "ID suelto"],
    [`  ${ID}  `, "ID con espacios"],
  ])("extrae el ID de %s (%s)", (entrada) => {
    expect(extraerIdYoutube(entrada)).toBe(ID);
  });

  it.each([
    "",
    "hola",
    "https://example.com/watch?v=" + ID,
    "https://youtu.be/corto",
    "https://www.youtube.com/watch",
  ])("devuelve null para %j", (entrada) => {
    expect(extraerIdYoutube(entrada)).toBeNull();
  });
});

describe("enlaces", () => {
  it("construye la miniatura y el enlace", () => {
    expect(miniaturaYoutube(ID)).toBe(`https://i.ytimg.com/vi/${ID}/hqdefault.jpg`);
    expect(enlaceYoutube(ID)).toBe(`https://www.youtube.com/watch?v=${ID}`);
  });
});

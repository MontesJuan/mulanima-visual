const CORTAS = /(?<=^|[\s“(¿])(a|al|con|de|del|e|el|en|es|la|las|lo|los|me|mi|ni|no|o|por|que|se|sin|su|sus|un|una|y)\s/gi;

/** Cortes de renglón: une artículos y preposiciones con su palabra, y no deja una palabra corta sola al final. */
export const fino = (texto: string) =>
  texto.replace(CORTAS, "$1\u00a0").replace(/(\s)(\S+)\s(\S+)$/, (_, s, a, b) => `${a.length + b.length < 13 ? "\u00a0" : s}${a}\u00a0${b}`).replace(/F\.\s/g, "F.\u00a0").replace(/-(?=\S)/g, "-\u2060");

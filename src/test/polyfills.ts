// Debe cargarse ANTES que react-dom (por eso va en su propio archivo, primero en setupFiles):
// React decide el nombre del evento animationend según 'AnimationEvent' en window y,
// sin esto, en jsdom escucha una variante con prefijo y los tests no lo reciben.
if (!("AnimationEvent" in window)) {
  Object.defineProperty(window, "AnimationEvent", { value: class AnimationEvent extends Event {} });
}

/** Tipos mínimos de la IFrame Player API de YouTube. */
export {};

declare global {
  interface YTPlayer {
    destroy(): void;
    getCurrentTime(): number;
    getDuration(): number;
  }
  interface Window {
    YT?: {
      Player: new (el: HTMLElement, opciones: Record<string, unknown>) => YTPlayer;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

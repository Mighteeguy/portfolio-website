declare module "vanta/dist/vanta.fog.min" {
  interface VantaEffect {
    destroy(): void;
    resize(): void;
  }

  interface VantaOptions {
    el: HTMLElement;
    THREE: typeof import("three");
    [key: string]: unknown;
  }

  export default function createVantaFog(options: VantaOptions): VantaEffect;
}

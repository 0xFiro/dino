import type { Engine } from '@babylonjs/core/Engines/engine';

export class DebugPanel {
  private container: HTMLDivElement;
  private fpsText: HTMLSpanElement;

  constructor(root: HTMLElement) {
    this.container = document.createElement('div');
    this.container.style.cssText = `
      position: absolute; bottom: 8px; left: 8px;
      color: rgba(255,255,255,0.5); font-size: 11px;
      font-family: monospace; pointer-events: none;
    `;
    this.fpsText = document.createElement('span');
    this.container.appendChild(this.fpsText);
    root.appendChild(this.container);
  }

  update(engine: Engine): void {
    this.fpsText.textContent = `${engine.getFps().toFixed(0)} FPS`;
  }

  dispose(): void {
    this.container.remove();
  }
}

import { Engine } from '@babylonjs/core/Engines/engine';
import { Scene } from '@babylonjs/core/scene';
import { Color4 } from '@babylonjs/core/Maths/math.color';
import '@babylonjs/core/Rendering/depthRendererSceneComponent';

export class GameRenderer {
  readonly engine: Engine;
  readonly scene: Scene;

  constructor(canvas: HTMLCanvasElement) {
    this.engine = new Engine(canvas, true, {
      preserveDrawingBuffer: true,
      stencil: true,
      antialias: true,
    });

    this.scene = new Scene(this.engine);
    this.scene.clearColor = new Color4(0.12, 0.11, 0.1, 1);
    this.scene.collisionsEnabled = true;
    this.scene.fogMode = Scene.FOGMODE_LINEAR;
    this.scene.fogStart = 30;
    this.scene.fogEnd = 50;
    this.scene.fogColor.set(0.12, 0.11, 0.1);

    window.addEventListener('resize', () => {
      this.engine.resize();
    });
  }

  render(): void {
    this.scene.render();
  }

  dispose(): void {
    this.scene.dispose();
    this.engine.dispose();
  }
}

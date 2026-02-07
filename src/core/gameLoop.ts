import type { Engine } from '@babylonjs/core/Engines/engine';
import { FIXED_TIMESTEP } from '../constants';

export class GameLoop {
  private accumulator = 0;
  private _paused = false;

  onFixedUpdate: ((dt: number) => void) | null = null;
  onRender: ((dt: number) => void) | null = null;

  get paused(): boolean {
    return this._paused;
  }

  start(engine: Engine): void {
    engine.runRenderLoop(() => {
      if (this._paused) return;

      const dt = Math.min(engine.getDeltaTime() / 1000, 0.1);
      this.accumulator += dt;

      while (this.accumulator >= FIXED_TIMESTEP) {
        this.onFixedUpdate?.(FIXED_TIMESTEP);
        this.accumulator -= FIXED_TIMESTEP;
      }

      this.onRender?.(dt);
    });
  }

  pause(): void {
    this._paused = true;
  }

  resume(): void {
    this._paused = false;
  }
}

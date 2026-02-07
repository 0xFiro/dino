import { System, type EcsWorld } from '../core/ecs';
import type { ThirdPersonCamera } from '../core/camera';
import type { InputManager } from '../core/input';
import { PlayerTagComponent } from '../components/playerTag';
import { TransformComponent } from '../components/transform';

export class CameraSystem extends System {
  constructor(
    private camera: ThirdPersonCamera,
    private input: InputManager,
  ) {
    super();
  }

  update(world: EcsWorld, dt: number): void {
    const players = world.query(PlayerTagComponent, TransformComponent);
    if (players.length === 0) return;

    const playerTransform = players[0]!.get<TransformComponent>(TransformComponent)!;

    this.camera.update(
      playerTransform.position,
      this.input.state.mouseDeltaX,
      this.input.state.mouseDeltaY,
      dt,
    );
  }
}

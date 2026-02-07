import { System, type EcsWorld } from '../core/ecs';
import { StaminaComponent } from '../components/stamina';
import { MovementComponent } from '../components/movement';

export class StaminaSystem extends System {
  update(world: EcsWorld, dt: number): void {
    const entities = world.query(StaminaComponent, MovementComponent);

    for (const entity of entities) {
      const stamina = entity.get<StaminaComponent>(StaminaComponent)!;
      const movement = entity.get<MovementComponent>(MovementComponent)!;

      const isMoving = movement.direction.lengthSquared() > 0.01;

      if (movement.isSprinting && isMoving) {
        stamina.stamina -= stamina.sprintDrainRate * dt;
        if (stamina.stamina <= 0) {
          stamina.stamina = 0;
          movement.isSprinting = false;
        }
      } else {
        stamina.stamina = Math.min(
          stamina.maxStamina,
          stamina.stamina + stamina.regenRate * dt,
        );
      }
    }
  }
}

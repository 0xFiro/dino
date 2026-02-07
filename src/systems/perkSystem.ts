import { System, type EcsWorld } from '../core/ecs';
import { PerkComponent } from '../components/perk';
import { MovementComponent } from '../components/movement';
import { PerkType } from '../types';

export class PerkSystem extends System {
  update(world: EcsWorld, dt: number): void {
    const entities = world.query(PerkComponent, MovementComponent);

    for (const entity of entities) {
      const perkComp = entity.get<PerkComponent>(PerkComponent)!;
      const movement = entity.get<MovementComponent>(MovementComponent)!;

      // Reset to base speeds each frame
      movement.walkSpeed = movement.baseWalkSpeed;
      movement.runSpeed = movement.baseRunSpeed;

      let speedMultiplier = 1;

      for (const perk of perkComp.perks) {
        // Tick cooldowns
        if (perk.cooldownTimer > 0) {
          perk.cooldownTimer = Math.max(0, perk.cooldownTimer - dt);
        }

        // Tick active duration
        if (perk.isActive && perk.definition.duration > 0) {
          perk.remainingDuration -= dt;
          if (perk.remainingDuration <= 0) {
            perk.isActive = false;
            perk.cooldownTimer = perk.definition.cooldown;
          }
        }

        // Apply modifiers
        if (perk.isActive || perk.definition.duration === 0) {
          switch (perk.definition.type) {
            case PerkType.Movement:
              speedMultiplier *= perk.definition.modifier;
              break;
            case PerkType.Airborne:
              // Handled by movement system (jump force modifier)
              break;
            case PerkType.Visibility:
              // Handled by AI system (detection range modifier)
              break;
          }
        }
      }

      movement.walkSpeed *= speedMultiplier;
      movement.runSpeed *= speedMultiplier;
    }
  }
}

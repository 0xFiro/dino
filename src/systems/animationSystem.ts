import { System, type EcsWorld } from '../core/ecs';
import { MovementComponent } from '../components/movement';
import { CombatComponent } from '../components/combat';
import { HealthComponent } from '../components/health';
import { MeshRendererComponent } from '../components/meshRenderer';
import { AttackType } from '../types';

/**
 * Procedural animation system — no AnimationMixer, just direct mesh manipulation.
 * Handles idle breathing, walk/run leg cycles, attack lunges, and hit flinches.
 */
export class AnimationSystem extends System {
  private time = 0;

  update(world: EcsWorld, dt: number): void {
    this.time += dt;
    const entities = world.query(MeshRendererComponent, MovementComponent, CombatComponent, HealthComponent);

    for (const entity of entities) {
      const meshComp = entity.get<MeshRendererComponent>(MeshRendererComponent)!;
      const movement = entity.get<MovementComponent>(MovementComponent)!;
      const combat = entity.get<CombatComponent>(CombatComponent)!;
      const health = entity.get<HealthComponent>(HealthComponent)!;
      const root = meshComp.rootNode;

      if (health.isDead) continue; // health system handles death tilt

      const isMoving = movement.direction.lengthSquared() > 0.01;
      const isAttacking = combat.currentAttack !== AttackType.None;
      const isHurt = health.invincibleTimer > 0.3;

      // Find body part meshes by name
      const body = root.getChildMeshes().find((m) => m.name === 'body');
      const head = root.getChildMeshes().find((m) => m.name === 'head');
      const legLU = root.getChildMeshes().find((m) => m.name === 'legLU');
      const legRU = root.getChildMeshes().find((m) => m.name === 'legRU');
      const tail1 = root.getChildMeshes().find((m) => m.name === 'tail1');

      if (isHurt && body) {
        // Flinch — tilt body back
        body.rotation.x = Math.sin(this.time * 20) * 0.15;
        continue;
      }

      if (isAttacking) {
        // Bite / lunge forward
        if (head) {
          const progress = 1 - (combat.attackTimer / combat.attackDuration);
          const lunge = progress < 0.5
            ? progress * 2 * -0.6
            : (1 - progress) * 2 * -0.6;
          head.position.z = head.position.z * 0 + (-1.3 + lunge);
        }
        // Jaw open effect — scale body slightly
        if (body) {
          body.scaling.y = 1.0 + Math.sin(combat.attackTimer * 15) * 0.05;
        }
        continue;
      }

      // Reset head position
      if (head) {
        head.position.z = -1.3;
      }

      if (isMoving) {
        // Walk / run cycle
        const cycleSpeed = movement.isSprinting ? 14 : 8;
        const legAmplitude = movement.isSprinting ? 0.5 : 0.3;
        const cycle = Math.sin(this.time * cycleSpeed);

        if (legLU) legLU.rotation.x = cycle * legAmplitude;
        if (legRU) legRU.rotation.x = -cycle * legAmplitude;

        // Body bob
        if (body) {
          body.position.y = 2.0 + Math.abs(Math.sin(this.time * cycleSpeed * 2)) * 0.1;
          body.scaling.y = 1.0;
          body.rotation.x = 0;
        }

        // Tail sway
        if (tail1) {
          tail1.rotation.y = Math.sin(this.time * cycleSpeed * 0.7) * 0.15;
        }
      } else {
        // Idle — gentle breathing
        if (body) {
          body.scaling.y = 1.0 + Math.sin(this.time * 2) * 0.02;
          body.position.y = 2.0;
          body.rotation.x = 0;
        }

        // Reset legs
        if (legLU) legLU.rotation.x = 0;
        if (legRU) legRU.rotation.x = 0;

        // Gentle tail sway
        if (tail1) {
          tail1.rotation.y = Math.sin(this.time * 1.5) * 0.08;
        }
      }
    }
  }
}

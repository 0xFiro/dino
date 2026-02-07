import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { System, type EcsWorld } from '../core/ecs';
import { CombatComponent } from '../components/combat';
import { TransformComponent } from '../components/transform';
import { HealthComponent } from '../components/health';
import { PlayerTagComponent } from '../components/playerTag';
import { EnemyTagComponent } from '../components/enemyTag';
import { MeshRendererComponent } from '../components/meshRenderer';
import { AttackType } from '../types';

export class CombatSystem extends System {
  update(world: EcsWorld, dt: number): void {
    const attackers = world.query(CombatComponent, TransformComponent);

    for (const attacker of attackers) {
      const combat = attacker.get<CombatComponent>(CombatComponent)!;

      // Tick cooldowns
      combat.normalCooldownTimer = Math.max(0, combat.normalCooldownTimer - dt);
      combat.specialCooldownTimer = Math.max(0, combat.specialCooldownTimer - dt);

      if (combat.currentAttack === AttackType.None) continue;

      combat.attackTimer -= dt;

      // Apply damage at the midpoint of the attack
      if (!combat.hasHitThisSwing && combat.attackTimer <= combat.attackDuration * 0.5) {
        const attackerTransform = attacker.get<TransformComponent>(TransformComponent)!;
        const isPlayer = attacker.has(PlayerTagComponent);

        const targets = isPlayer
          ? world.query(EnemyTagComponent, TransformComponent, HealthComponent)
          : world.query(PlayerTagComponent, TransformComponent, HealthComponent);

        const range = combat.currentAttack === AttackType.Special
          ? combat.specialRange
          : combat.attackRange;
        const damage = combat.currentAttack === AttackType.Special
          ? combat.specialDamage
          : combat.normalDamage;

        for (const target of targets) {
          const targetTransform = target.get<TransformComponent>(TransformComponent)!;
          const dist = Vector3.Distance(attackerTransform.position, targetTransform.position);

          if (dist <= range) {
            const health = target.get<HealthComponent>(HealthComponent)!;
            const wasHit = health.takeDamage(damage);

            // Flash the target mesh red briefly on hit
            if (wasHit) {
              const meshComp = target.get<MeshRendererComponent>(MeshRendererComponent);
              if (meshComp) {
                this.flashHit(meshComp);
              }
            }
          }
        }

        combat.hasHitThisSwing = true;
      }

      if (combat.attackTimer <= 0) {
        combat.currentAttack = AttackType.None;
      }
    }
  }

  private flashHit(meshComp: MeshRendererComponent): void {
    const meshes = meshComp.rootNode.getChildMeshes();
    const originalColors = meshes.map((m) => {
      const mat = m.material as { diffuseColor?: { clone: () => unknown } } | null;
      return mat?.diffuseColor?.clone?.();
    });

    // Set all meshes to red
    for (const mesh of meshes) {
      const mat = mesh.material as { diffuseColor?: { set: (r: number, g: number, b: number) => void } } | null;
      mat?.diffuseColor?.set?.(1, 0.2, 0.2);
    }

    // Restore after 150ms
    setTimeout(() => {
      meshes.forEach((mesh, i) => {
        const mat = mesh.material as { diffuseColor?: unknown } | null;
        if (mat && originalColors[i]) {
          mat.diffuseColor = originalColors[i];
        }
      });
    }, 150);
  }
}

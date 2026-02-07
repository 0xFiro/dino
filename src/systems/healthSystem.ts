import { System, type EcsWorld } from '../core/ecs';
import { HealthComponent } from '../components/health';
import { MeshRendererComponent } from '../components/meshRenderer';
import { PhysicsBodyComponent } from '../components/physicsBody';
import { PlayerTagComponent } from '../components/playerTag';
import { DEATH_REMOVE_DELAY } from '../constants';

export class HealthSystem extends System {
  private onPlayerDeath: (() => void) | null = null;

  setPlayerDeathCallback(cb: () => void): void {
    this.onPlayerDeath = cb;
  }

  update(world: EcsWorld, dt: number): void {
    const entities = world.query(HealthComponent);

    for (const entity of entities) {
      const health = entity.get<HealthComponent>(HealthComponent)!;

      // Tick invincibility
      if (health.invincibleTimer > 0) {
        health.invincibleTimer -= dt;
      }

      // Handle death
      if (health.isDead) {
        health.deathTimer += dt;

        // Tip the mesh over for death animation
        const meshComp = entity.get<MeshRendererComponent>(MeshRendererComponent);
        if (meshComp && health.deathTimer < 1.0) {
          const progress = Math.min(health.deathTimer / 0.8, 1.0);
          meshComp.rootNode.rotation.z = progress * (Math.PI / 2);
        }

        // Check if player died
        if (entity.has(PlayerTagComponent) && health.deathTimer > 1.0 && this.onPlayerDeath) {
          this.onPlayerDeath();
          this.onPlayerDeath = null; // only fire once
        }

        // Remove enemy entities after delay
        if (!entity.has(PlayerTagComponent) && health.deathTimer > DEATH_REMOVE_DELAY) {
          // Dispose the mesh
          const mesh = entity.get<MeshRendererComponent>(MeshRendererComponent);
          if (mesh) {
            mesh.rootNode.dispose();
          }

          // Remove physics
          const phys = entity.get<PhysicsBodyComponent>(PhysicsBodyComponent);
          if (phys) {
            phys.aggregate.dispose();
          }

          world.removeEntity(entity);
        }
      }
    }
  }
}

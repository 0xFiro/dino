import { System, type EcsWorld } from '../core/ecs';
import { AiStateComponent } from '../components/aiState';
import { TransformComponent } from '../components/transform';
import { MovementComponent } from '../components/movement';
import { CombatComponent } from '../components/combat';
import { HealthComponent } from '../components/health';
import { PlayerTagComponent } from '../components/playerTag';
import { AiPhase, AttackType } from '../types';
import { randomAngle } from '../utils/math';

export class AiSystem extends System {
  update(world: EcsWorld, dt: number): void {
    // Find player
    const players = world.query(PlayerTagComponent, TransformComponent);
    if (players.length === 0) return;
    const playerPos = players[0]!.get<TransformComponent>(TransformComponent)!.position;

    const enemies = world.query(AiStateComponent, TransformComponent, MovementComponent, CombatComponent, HealthComponent);

    for (const entity of enemies) {
      const ai = entity.get<AiStateComponent>(AiStateComponent)!;
      const transform = entity.get<TransformComponent>(TransformComponent)!;
      const movement = entity.get<MovementComponent>(MovementComponent)!;
      const combat = entity.get<CombatComponent>(CombatComponent)!;
      const health = entity.get<HealthComponent>(HealthComponent)!;

      if (health.isDead) {
        movement.direction.set(0, 0, 0);
        continue;
      }

      const toPlayer = playerPos.subtract(transform.position);
      toPlayer.y = 0;
      const dist = toPlayer.length();

      // Check retreat condition
      if (health.hp / health.maxHp < ai.retreatHpThreshold && ai.phase !== AiPhase.Retreat) {
        ai.phase = AiPhase.Retreat;
        ai.stateTimer = 3;
      }

      switch (ai.phase) {
        case AiPhase.Patrol:
          this.doPatrol(ai, transform, movement, dt);
          if (dist < ai.detectionRange) {
            ai.phase = AiPhase.Chase;
          }
          break;

        case AiPhase.Chase:
          if (dist > 0.1) {
            movement.direction.copyFrom(toPlayer.normalize());
          }
          movement.isSprinting = true;
          if (dist < ai.attackRange) {
            ai.phase = AiPhase.Attack;
          }
          if (dist > ai.detectionRange * 1.5) {
            ai.phase = AiPhase.Patrol;
          }
          break;

        case AiPhase.Attack:
          movement.direction.set(0, 0, 0);
          movement.isSprinting = false;

          // Face player
          if (dist > 0.1) {
            const faceDir = toPlayer.normalize();
            movement.facingAngle = Math.atan2(faceDir.x, faceDir.z);
          }

          if (combat.normalCooldownTimer <= 0 && combat.currentAttack === AttackType.None) {
            combat.currentAttack = AttackType.Normal;
            combat.normalCooldownTimer = combat.normalCooldown;
            combat.attackTimer = combat.attackDuration;
            combat.hasHitThisSwing = false;
          }

          if (dist > ai.attackRange * 1.5) {
            ai.phase = AiPhase.Chase;
          }
          break;

        case AiPhase.Retreat: {
          if (dist > 0.1) {
            const away = toPlayer.normalize().scale(-1);
            movement.direction.copyFrom(away);
          }
          movement.isSprinting = true;

          ai.stateTimer -= dt;
          if (ai.stateTimer <= 0) {
            ai.phase = AiPhase.Patrol;
          }
          break;
        }
      }
    }
  }

  private doPatrol(
    ai: AiStateComponent,
    transform: TransformComponent,
    movement: MovementComponent,
    _dt: number,
  ): void {
    const dx = ai.patrolTargetX - transform.position.x;
    const dz = ai.patrolTargetZ - transform.position.z;
    const dist = Math.sqrt(dx * dx + dz * dz);

    if (dist < 1.5) {
      // Pick new patrol target
      const angle = randomAngle();
      ai.patrolTargetX = ai.patrolCenterX + Math.cos(angle) * ai.patrolRadius;
      ai.patrolTargetZ = ai.patrolCenterZ + Math.sin(angle) * ai.patrolRadius;
    }

    if (dist > 0.1) {
      movement.direction.set(dx / dist, 0, dz / dist);
    }
    movement.isSprinting = false;
  }
}

import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { System, type EcsWorld } from '../core/ecs';
import type { InputManager } from '../core/input';
import type { ThirdPersonCamera } from '../core/camera';
import { MovementComponent } from '../components/movement';
import { CombatComponent } from '../components/combat';
import { PlayerTagComponent } from '../components/playerTag';
import { TargetLockComponent } from '../components/targetLock';
import { EnemyTagComponent } from '../components/enemyTag';
import { TransformComponent } from '../components/transform';
import { AttackType } from '../types';

export class InputSystem extends System {
  constructor(
    private input: InputManager,
    private camera: ThirdPersonCamera,
  ) {
    super();
  }

  update(world: EcsWorld, _dt: number): void {
    const players = world.query(PlayerTagComponent, MovementComponent, CombatComponent);
    if (players.length === 0) return;
    const player = players[0]!;

    const movement = player.get<MovementComponent>(MovementComponent)!;
    const combat = player.get<CombatComponent>(CombatComponent)!;
    const state = this.input.state;

    // Movement direction relative to camera
    const dir = new Vector3(0, 0, 0);
    const forward = this.camera.getForwardDirection();
    const right = this.camera.getRightDirection();

    if (state.forward) dir.addInPlace(forward);
    if (state.backward) dir.subtractInPlace(forward);
    if (state.left) dir.subtractInPlace(right);
    if (state.right) dir.addInPlace(right);

    if (dir.lengthSquared() > 0.001) {
      dir.normalize();
    }

    movement.direction.copyFrom(dir);
    movement.isSprinting = state.sprint;
    movement.wantsJump = state.jump;

    // Combat
    if (state.attackNormal && combat.normalCooldownTimer <= 0 && combat.currentAttack === AttackType.None) {
      combat.currentAttack = AttackType.Normal;
      combat.normalCooldownTimer = combat.normalCooldown;
      combat.attackTimer = combat.attackDuration;
      combat.hasHitThisSwing = false;
    }
    if (state.attackSpecial && combat.specialCooldownTimer <= 0 && combat.currentAttack === AttackType.None) {
      combat.currentAttack = AttackType.Special;
      combat.specialCooldownTimer = combat.specialCooldown;
      combat.attackTimer = combat.attackDuration;
      combat.hasHitThisSwing = false;
    }

    // Target lock
    if (state.lockTarget) {
      const lock = player.get<TargetLockComponent>(TargetLockComponent);
      const playerTransform = player.get<TransformComponent>(TransformComponent);
      if (lock && playerTransform) {
        this.cycleTarget(world, lock, playerTransform);
      }
    }
  }

  private cycleTarget(
    world: EcsWorld,
    lock: TargetLockComponent,
    playerTransform: TransformComponent,
  ): void {
    const enemies = world.query(EnemyTagComponent, TransformComponent);
    if (enemies.length === 0) {
      lock.lockedEntityId = null;
      return;
    }

    // Sort by distance
    const sorted = enemies
      .map((e) => ({
        entity: e,
        dist: Vector3.Distance(
          playerTransform.position,
          e.get<TransformComponent>(TransformComponent)!.position,
        ),
      }))
      .sort((a, b) => a.dist - b.dist);

    if (lock.lockedEntityId === null) {
      lock.lockedEntityId = sorted[0]!.entity.id;
    } else {
      const currentIdx = sorted.findIndex((s) => s.entity.id === lock.lockedEntityId);
      const nextIdx = (currentIdx + 1) % sorted.length;
      lock.lockedEntityId = sorted[nextIdx]!.entity.id;
    }
  }
}

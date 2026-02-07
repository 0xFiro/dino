import { MeshBuilder } from '@babylonjs/core/Meshes/meshBuilder';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import type { Scene } from '@babylonjs/core/scene';
import type { ShadowGenerator } from '@babylonjs/core/Lights/Shadows/shadowGenerator';
import type { Mesh } from '@babylonjs/core/Meshes/mesh';
import { Entity } from '../core/ecs';
import type { PhysicsWorld } from '../core/physics';
import { PhysicsShapeType } from '../core/physics';
import { TransformComponent } from '../components/transform';
import { MeshRendererComponent } from '../components/meshRenderer';
import { PhysicsBodyComponent } from '../components/physicsBody';
import { HealthComponent } from '../components/health';
import { StaminaComponent } from '../components/stamina';
import { CombatComponent } from '../components/combat';
import { MovementComponent } from '../components/movement';
import { PerkComponent } from '../components/perk';
import { PlayerTagComponent } from '../components/playerTag';
import { TargetLockComponent } from '../components/targetLock';
import { createTRexMesh } from '../models/trex';
import {
  PLAYER_HP,
  PLAYER_STAMINA,
  PLAYER_STAMINA_REGEN,
  PLAYER_STAMINA_DRAIN,
  PLAYER_WALK_SPEED,
  PLAYER_RUN_SPEED,
  PLAYER_JUMP_FORCE,
  PLAYER_NORMAL_DAMAGE,
  PLAYER_SPECIAL_DAMAGE,
  PLAYER_NORMAL_COOLDOWN,
  PLAYER_SPECIAL_COOLDOWN,
  PLAYER_ATTACK_RANGE,
  PLAYER_SPECIAL_RANGE,
  PLAYER_ATTACK_DURATION,
} from '../constants';

export function createPlayerEntity(
  scene: Scene,
  physics: PhysicsWorld,
  shadowGen: ShadowGenerator,
): Entity {
  const mesh = createTRexMesh(scene);
  mesh.position = new Vector3(0, 0, 0);

  // Add shadows to all child meshes
  for (const child of mesh.getChildMeshes()) {
    shadowGen.addShadowCaster(child as Mesh);
    child.receiveShadows = true;
  }

  // Physics collider — invisible box around the dino
  const collider = MeshBuilder.CreateBox('playerCollider', {
    width: 1.4,
    height: 2.8,
    depth: 2.4,
  }, scene);
  collider.position = new Vector3(0, 1.4, 0);
  collider.isVisible = false;
  collider.parent = mesh;

  // We need a root mesh for physics
  const physMesh = MeshBuilder.CreateBox('playerPhysMesh', {
    width: 1.4,
    height: 2.8,
    depth: 2.4,
  }, scene);
  physMesh.position = new Vector3(0, 1.4, 0);
  physMesh.isVisible = false;

  const aggregate = physics.createAggregate(physMesh, PhysicsShapeType.BOX, {
    mass: 5,
    restitution: 0.0,
    friction: 0.8,
  });

  // Lock rotation so dino doesn't tip over
  aggregate.body.setMassProperties({
    inertia: new Vector3(0, 0, 0),
  });

  // Link mesh position to physics mesh
  scene.onBeforeRenderObservable.add(() => {
    mesh.position.copyFrom(physMesh.position);
    mesh.position.y -= 1.4; // offset since physics box is centered
  });

  const entity = new Entity();
  entity
    .add(new PlayerTagComponent())
    .add(new TransformComponent())
    .add(new MeshRendererComponent(mesh))
    .add(new PhysicsBodyComponent(aggregate))
    .add(new HealthComponent(PLAYER_HP))
    .add(new StaminaComponent(PLAYER_STAMINA, PLAYER_STAMINA_REGEN, PLAYER_STAMINA_DRAIN))
    .add(new CombatComponent({
      normalDamage: PLAYER_NORMAL_DAMAGE,
      specialDamage: PLAYER_SPECIAL_DAMAGE,
      normalCooldown: PLAYER_NORMAL_COOLDOWN,
      specialCooldown: PLAYER_SPECIAL_COOLDOWN,
      attackDuration: PLAYER_ATTACK_DURATION,
      attackRange: PLAYER_ATTACK_RANGE,
      specialRange: PLAYER_SPECIAL_RANGE,
    }))
    .add(new MovementComponent(PLAYER_WALK_SPEED, PLAYER_RUN_SPEED, PLAYER_JUMP_FORCE))
    .add(new PerkComponent())
    .add(new TargetLockComponent());

  return entity;
}

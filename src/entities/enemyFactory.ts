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
import { EnemyTagComponent } from '../components/enemyTag';
import { AiStateComponent } from '../components/aiState';
import { createRaptorMesh } from '../models/raptor';
import { createPteranodonMesh } from '../models/pteranodon';
import { DinoSpecies, PerkType } from '../types';
import * as C from '../constants';

function addShadowsToMesh(root: { getChildMeshes: () => { receiveShadows: boolean }[] }, shadowGen: ShadowGenerator): void {
  for (const child of root.getChildMeshes()) {
    shadowGen.addShadowCaster(child as Mesh);
    child.receiveShadows = true;
  }
}

export function createRaptorEntity(
  scene: Scene,
  physics: PhysicsWorld,
  shadowGen: ShadowGenerator,
  spawnX: number,
  spawnZ: number,
): Entity {
  const mesh = createRaptorMesh(scene);
  mesh.position = new Vector3(spawnX, 0, spawnZ);
  addShadowsToMesh(mesh, shadowGen);

  const physMesh = MeshBuilder.CreateBox(`raptorPhys_${spawnX}_${spawnZ}`, {
    width: 0.9,
    height: 2.0,
    depth: 1.6,
  }, scene);
  physMesh.position = new Vector3(spawnX, 1.0, spawnZ);
  physMesh.isVisible = false;

  const aggregate = physics.createAggregate(physMesh, PhysicsShapeType.BOX, {
    mass: 3,
    restitution: 0.0,
    friction: 0.6,
  });

  aggregate.body.setMassProperties({ inertia: new Vector3(0, 0, 0) });

  scene.onBeforeRenderObservable.add(() => {
    mesh.position.copyFrom(physMesh.position);
    mesh.position.y -= 1.0;
  });

  const perkComp = new PerkComponent();
  perkComp.perks.push({
    definition: {
      id: 'raptor-speed',
      type: PerkType.Movement,
      modifier: C.RAPTOR_SPEED_MULTIPLIER,
      duration: 0, // passive
      cooldown: 0,
    },
    remainingDuration: 0,
    cooldownTimer: 0,
    isActive: true,
  });

  const entity = new Entity();
  entity
    .add(new EnemyTagComponent(DinoSpecies.Raptor))
    .add(new TransformComponent())
    .add(new MeshRendererComponent(mesh))
    .add(new PhysicsBodyComponent(aggregate))
    .add(new HealthComponent(C.RAPTOR_HP))
    .add(new StaminaComponent(80, 20, 15))
    .add(new CombatComponent({
      normalDamage: C.RAPTOR_DAMAGE,
      specialDamage: 0,
      normalCooldown: C.RAPTOR_COOLDOWN,
      specialCooldown: Infinity,
      attackDuration: 0.3,
      attackRange: C.RAPTOR_ATTACK_RANGE,
      specialRange: 0,
    }))
    .add(new MovementComponent(C.RAPTOR_WALK_SPEED, C.RAPTOR_RUN_SPEED, C.RAPTOR_JUMP_FORCE))
    .add(new AiStateComponent(spawnX, spawnZ, C.RAPTOR_DETECTION_RANGE, C.RAPTOR_ATTACK_RANGE))
    .add(perkComp);

  return entity;
}

export function createPteranodonEntity(
  scene: Scene,
  physics: PhysicsWorld,
  shadowGen: ShadowGenerator,
  spawnX: number,
  spawnZ: number,
): Entity {
  const mesh = createPteranodonMesh(scene);
  mesh.position = new Vector3(spawnX, 0, spawnZ);
  addShadowsToMesh(mesh, shadowGen);

  const physMesh = MeshBuilder.CreateBox(`pteroPhys_${spawnX}_${spawnZ}`, {
    width: 1.0,
    height: 1.5,
    depth: 1.3,
  }, scene);
  physMesh.position = new Vector3(spawnX, 0.75, spawnZ);
  physMesh.isVisible = false;

  const aggregate = physics.createAggregate(physMesh, PhysicsShapeType.BOX, {
    mass: 2,
    restitution: 0.0,
    friction: 0.6,
  });

  aggregate.body.setMassProperties({ inertia: new Vector3(0, 0, 0) });

  scene.onBeforeRenderObservable.add(() => {
    mesh.position.copyFrom(physMesh.position);
    mesh.position.y -= 0.75;
  });

  const perkComp = new PerkComponent();
  perkComp.perks.push({
    definition: {
      id: 'ptero-flight',
      type: PerkType.Airborne,
      modifier: 2.0,
      duration: C.PTERANODON_FLIGHT_DURATION,
      cooldown: C.PTERANODON_FLIGHT_COOLDOWN,
    },
    remainingDuration: C.PTERANODON_FLIGHT_DURATION,
    cooldownTimer: 0,
    isActive: false,
  });

  const entity = new Entity();
  entity
    .add(new EnemyTagComponent(DinoSpecies.Pteranodon))
    .add(new TransformComponent())
    .add(new MeshRendererComponent(mesh))
    .add(new PhysicsBodyComponent(aggregate))
    .add(new HealthComponent(C.PTERANODON_HP))
    .add(new StaminaComponent(60, 15, 10))
    .add(new CombatComponent({
      normalDamage: C.PTERANODON_DAMAGE,
      specialDamage: 0,
      normalCooldown: C.PTERANODON_COOLDOWN,
      specialCooldown: Infinity,
      attackDuration: 0.4,
      attackRange: C.PTERANODON_ATTACK_RANGE,
      specialRange: 0,
    }))
    .add(new MovementComponent(C.PTERANODON_WALK_SPEED, C.PTERANODON_RUN_SPEED, C.PTERANODON_JUMP_FORCE))
    .add(new AiStateComponent(spawnX, spawnZ, C.PTERANODON_DETECTION_RANGE, C.PTERANODON_ATTACK_RANGE))
    .add(perkComp);

  return entity;
}

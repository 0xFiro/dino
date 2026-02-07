# ECS Overview

## What is ECS?

Entity-Component-System is an architectural pattern that separates data from behavior:

- **Entities** are just IDs (numbers) that hold components
- **Components** are pure data containers (no methods/behavior)
- **Systems** process entities matching specific component combinations

## Why Custom ECS?

With fewer than 50 entities in the game, a library like bitECS or miniplex would add dependency overhead without meaningful performance benefit. The custom implementation is transparent, debuggable, and fits in a single file.

## Adding a New Entity Type

1. Create a model in `src/models/` (define limb configuration)
2. Create a factory in `src/entities/` that:
   - Builds the mesh
   - Creates a physics collider
   - Assembles an Entity with all needed components
3. Spawn it in `game.ts`

## Adding a New Component

1. Create a new file in `src/components/`
2. Extend `Component` base class
3. Set `static readonly type = 'YourName'`
4. Add it to entities via `.add()` in factory functions

Example:
```typescript
import { Component } from '../core/ecs';

export class PoisonComponent extends Component {
  static readonly type = 'Poison';
  damagePerSecond = 5;
  duration = 3;
  elapsed = 0;
}
```

## Adding a New System

1. Create a new file in `src/systems/`
2. Extend `System` base class
3. Implement `update(world: EcsWorld, dt: number)`
4. Register it in `game.ts` at the correct position in the execution order

Example:
```typescript
import { System, type EcsWorld } from '../core/ecs';
import { PoisonComponent } from '../components/poison';
import { HealthComponent } from '../components/health';

export class PoisonSystem extends System {
  update(world: EcsWorld, dt: number): void {
    const entities = world.query(PoisonComponent, HealthComponent);
    for (const entity of entities) {
      const poison = entity.get<PoisonComponent>(PoisonComponent)!;
      const health = entity.get<HealthComponent>(HealthComponent)!;
      poison.elapsed += dt;
      health.takeDamage(poison.damagePerSecond * dt);
      if (poison.elapsed >= poison.duration) {
        entity.remove(PoisonComponent);
      }
    }
  }
}
```

## Component Dependencies

```
PlayerTagComponent ─────────┐
EnemyTagComponent ──────────┤
TransformComponent ─────────┤
MeshRendererComponent ──────┤── Core (every visible entity)
PhysicsBodyComponent ───────┘

HealthComponent ────────────┐
StaminaComponent ───────────┤── Combat entities
CombatComponent ────────────┤
MovementComponent ──────────┘

AiStateComponent ───────────── Enemy-only
PerkComponent ──────────────── Species-based modifiers
TargetLockComponent ────────── Player-only
```

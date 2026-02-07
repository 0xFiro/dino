# Architecture

## Overview

Dino Room Brawl uses a custom **Entity-Component-System (ECS)** architecture with Babylon.js for rendering and Havok for physics.

## ECS Pattern

### Entity
A simple ID container holding a `Map<string, Component>`. No behavior.

### Component
Pure data class with a `static type` string identifier. Examples:
- `HealthComponent`: hp, maxHp, invincibleTimer, isDead
- `MovementComponent`: direction, speed, sprint, jump
- `CombatComponent`: attackType, damage, cooldowns, range
- `AiStateComponent`: FSM phase, patrol config, detection range

### System
Processes all entities matching a required component set. Runs in strict order each frame.

### EcsWorld
Registry holding entities and systems. Provides `query()` for component-based filtering and `update()` to tick all systems.

## System Execution Order

```
1. InputSystem      - Reads keyboard/mouse → writes to Movement/Combat
2. AiSystem         - Enemy FSM → writes to Movement/Combat
3. PerkSystem       - Ticks perk timers, applies speed/jump modifiers
4. StaminaSystem    - Drain/regen stamina based on sprint state
5. MovementSystem   - Applies movement forces to physics bodies
6. PhysicsSyncSystem - Copies physics body state → Transform/Mesh
7. CombatSystem     - Distance-based hit detection, applies damage
8. HealthSystem     - Death checks, invincibility timers, entity removal
9. AnimationSystem  - Picks animation state (idle/walk/run/attack/hit/KO)
10. CameraSystem    - Updates third-person camera rig
```

## Game Loop

Fixed timestep (1/60s) with accumulator pattern:
- Physics runs at consistent 60Hz regardless of frame rate
- Rendering happens at display refresh rate
- `GameLoop` wraps Babylon's `engine.runRenderLoop()`

## Physics

- **Havok** physics engine via `@babylonjs/havok`
- Characters use box colliders with locked rotation (no tipping)
- Furniture and walls are static bodies
- Ground check via Y-position threshold

## Rendering

- **Babylon.js** with WebGL2
- PBR materials (StandardMaterial with diffuse/specular)
- Shadow mapping (2048px, blur exponential)
- Directional + hemispheric + point lighting for warm room ambiance

## UI

All UI is HTML/CSS overlaid on the canvas (`#ui-root`):
- `pointer-events: none` on root lets clicks pass through to canvas
- Individual UI elements re-enable pointer events as needed
- Zero impact on 3D draw calls

## Procedural Models

Dinosaurs are built from composed Babylon.js primitives (boxes, spheres, cylinders):
- `dinoBuilder.ts` provides a generic limb-composition function
- Each species (`trex.ts`, `raptor.ts`, `pteranodon.ts`) defines limb configurations
- All geometry is created at init time, no runtime mesh generation

# Controls

## Input Scheme

| Key | Action | Notes |
|-----|--------|-------|
| W | Move forward | Relative to camera facing |
| A | Move left | Relative to camera facing |
| S | Move backward | Relative to camera facing |
| D | Move right | Relative to camera facing |
| Mouse | Rotate camera | Requires pointer lock (click canvas) |
| Space | Jump | Only when grounded |
| Shift | Sprint | Drains stamina; auto-stops when depleted |
| Left Click | Normal attack (bite) | 0.8s cooldown, 3.5 unit range |
| Right Click | Special attack (roar) | 5s cooldown, 8 unit AoE radius |
| Tab | Lock/cycle target | Cycles nearest enemies by distance |
| Esc | Pause/unpause | Opens pause menu overlay |

## Camera

Third-person camera with spring smoothing:
- Orbits around the player based on mouse movement
- Pitch clamped between -0.5 and 1.2 radians
- Smooth lerp using frame-rate independent formula: `1 - exp(-speed * dt)`
- Distance: 10 units, height offset: 5 units

## Combat

### Normal Attack (Bite)
- Damage: 15
- Range: 3.5 units
- Cooldown: 0.8 seconds
- Hit detection at 50% of attack duration

### Special Attack (Roar Shockwave)
- Damage: 30
- Range: 8 units (area of effect)
- Cooldown: 5 seconds
- Hits all enemies in range

### Invincibility
- 0.5 seconds of invincibility after taking damage
- Visual flash (red) on hit

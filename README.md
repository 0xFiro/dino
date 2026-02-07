# Dino Room Brawl

A browser-based 3D action game where you control a miniature T-Rex fighting AI dinosaurs inside a living room. Built with **Babylon.js**, **TypeScript**, and **Vite**.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) and click to play.

## Production Build

```bash
npm run build
npm run preview
```

## Docker

```bash
docker compose up --build
```

Game is served at [http://localhost:8080](http://localhost:8080).

## Controls

| Key | Action |
|-----|--------|
| `W A S D` | Move |
| `Mouse` | Look around |
| `Space` | Jump |
| `Shift` | Sprint |
| `Left Click` | Bite attack |
| `Right Click` | Roar shockwave (AoE) |
| `Tab` | Lock/cycle target |
| `Esc` | Pause |

## Gameplay

- **Player**: T-Rex with bite (melee) and roar shockwave (AoE special, 5s cooldown)
- **Raptors**: Fast melee attackers with passive speed perk (1.3x)
- **Pteranodons**: Flying enemies with aerial perk and ranged swoop
- **AI**: Patrol → Chase → Attack → Retreat (below 25% HP)
- **Perks**: Species-based modifiers (movement, visibility, airborne)
- **Health + Stamina**: Sprint drains stamina, auto-regen when idle

## Architecture

Custom lightweight **Entity-Component-System (ECS)** pattern:

- **Entities**: IDs with component bags
- **Components**: Pure data (health, movement, combat, AI state, perks)
- **Systems**: Ordered processors (input → AI → perks → stamina → movement → physics → combat → health → animation → camera)

See [docs/architecture.md](docs/architecture.md) for details.

## Tech Stack

| Tool | Purpose |
|------|---------|
| [Babylon.js](https://www.babylonjs.com/) | 3D rendering + PBR materials |
| [Havok](https://www.havok.com/) | Physics engine |
| [Vite](https://vitejs.dev/) | Build tool + dev server |
| TypeScript | Type safety |
| ESLint + Prettier | Code quality |
| Docker + Nginx | Containerized deployment |

## Project Structure

```
src/
  main.ts              # Entry point
  game.ts              # Game orchestrator
  constants.ts         # All tuning parameters
  core/                # Engine layer (ECS, renderer, input, camera, physics)
  components/          # Pure data components (health, combat, movement, etc.)
  systems/             # Behavior processors (AI, combat, animation, etc.)
  entities/            # Factory functions (player, enemies, environment)
  models/              # Procedural dinosaur geometry builders
  world/               # Room, furniture, boundaries
  ui/                  # HTML/CSS overlay (HUD, pause, controls)
  utils/               # Math helpers, debug panel
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Type-check + production build |
| `npm run preview` | Serve production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |

## License

MIT

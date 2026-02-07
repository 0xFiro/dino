import { EcsWorld } from './core/ecs';
import { GameRenderer } from './core/renderer';
import { GameLoop } from './core/gameLoop';
import { InputManager } from './core/input';
import { ThirdPersonCamera } from './core/camera';
import { PhysicsWorld } from './core/physics';
import { UIManager } from './ui/uiManager';

// Systems
import { InputSystem } from './systems/inputSystem';
import { AiSystem } from './systems/aiSystem';
import { PerkSystem } from './systems/perkSystem';
import { StaminaSystem } from './systems/staminaSystem';
import { MovementSystem } from './systems/movementSystem';
import { PhysicsSyncSystem } from './systems/physicsSync';
import { CombatSystem } from './systems/combatSystem';
import { HealthSystem } from './systems/healthSystem';
import { AnimationSystem } from './systems/animationSystem';
import { CameraSystem } from './systems/cameraSystem';

// Entities
import { buildEnvironment } from './entities/environmentFactory';
import { createPlayerEntity } from './entities/playerFactory';
import { createRaptorEntity, createPteranodonEntity } from './entities/enemyFactory';

// Components (for reading)
import { HealthComponent } from './components/health';
import { StaminaComponent } from './components/stamina';
import { CombatComponent } from './components/combat';
import { PlayerTagComponent } from './components/playerTag';
import { TargetLockComponent } from './components/targetLock';
import { EnemyTagComponent } from './components/enemyTag';

export class Game {
  private ecs: EcsWorld;
  private renderer: GameRenderer;
  private loop: GameLoop;
  private input: InputManager;
  private camera: ThirdPersonCamera;
  private physics: PhysicsWorld;
  private ui: UIManager;
  private paused = false;
  private started = false;

  constructor(
    private canvas: HTMLCanvasElement,
    uiRoot: HTMLElement,
  ) {
    this.ecs = new EcsWorld();
    this.renderer = new GameRenderer(canvas);
    this.loop = new GameLoop();
    this.input = new InputManager(canvas);
    this.camera = new ThirdPersonCamera(this.renderer.scene);
    this.physics = new PhysicsWorld();
    this.ui = new UIManager(uiRoot);
  }

  async init(): Promise<void> {
    // Initialize physics engine
    await this.physics.init(this.renderer.scene);

    // Build environment
    const shadowGen = buildEnvironment(this.renderer.scene, this.physics);

    // Spawn player
    const player = createPlayerEntity(this.renderer.scene, this.physics, shadowGen);
    this.ecs.addEntity(player);

    // Spawn enemies
    const enemySpawns: { type: 'raptor' | 'pteranodon'; x: number; z: number }[] = [
      { type: 'raptor', x: -10, z: 8 },
      { type: 'raptor', x: 10, z: -5 },
      { type: 'raptor', x: -5, z: -10 },
      { type: 'pteranodon', x: 12, z: 12 },
      { type: 'pteranodon', x: -12, z: -8 },
    ];

    for (const spawn of enemySpawns) {
      const entity = spawn.type === 'raptor'
        ? createRaptorEntity(this.renderer.scene, this.physics, shadowGen, spawn.x, spawn.z)
        : createPteranodonEntity(this.renderer.scene, this.physics, shadowGen, spawn.x, spawn.z);
      this.ecs.addEntity(entity);
    }

    // Register systems (order matters!)
    this.ecs.addSystem(new InputSystem(this.input, this.camera));
    this.ecs.addSystem(new AiSystem());
    this.ecs.addSystem(new PerkSystem());
    this.ecs.addSystem(new StaminaSystem());
    this.ecs.addSystem(new MovementSystem());
    this.ecs.addSystem(new PhysicsSyncSystem());
    this.ecs.addSystem(new CombatSystem());

    const healthSystem = new HealthSystem();
    healthSystem.setPlayerDeathCallback(() => {
      this.onPlayerDeath();
    });
    this.ecs.addSystem(healthSystem);

    this.ecs.addSystem(new AnimationSystem());
    this.ecs.addSystem(new CameraSystem(this.camera, this.input));

    // Wire game loop
    this.loop.onFixedUpdate = (dt) => {
      this.input.poll();

      if (this.input.state.pause) {
        this.togglePause();
        return;
      }

      if (!this.started) return;

      this.ecs.update(dt);
    };

    this.loop.onRender = (_dt) => {
      // Update UI
      const players = this.ecs.query(PlayerTagComponent);
      if (players.length > 0) {
        const player = players[0]!;
        const health = player.get<HealthComponent>(HealthComponent);
        const stamina = player.get<StaminaComponent>(StaminaComponent);
        const combat = player.get<CombatComponent>(CombatComponent);

        if (health && stamina && combat) {
          this.ui.updateHUD(health, stamina, combat);
        }

        // Target lock UI
        const lock = player.get<TargetLockComponent>(TargetLockComponent);
        if (lock?.lockedEntityId !== null && lock?.lockedEntityId !== undefined) {
          const target = this.ecs.getEntityById(lock.lockedEntityId);
          if (target) {
            const targetHealth = target.get<HealthComponent>(HealthComponent);
            const targetEnemy = target.get<EnemyTagComponent>(EnemyTagComponent);
            if (targetHealth && targetEnemy) {
              this.ui.showTargetHP(
                targetEnemy.species.charAt(0).toUpperCase() + targetEnemy.species.slice(1),
                targetHealth.hp,
                targetHealth.maxHp,
              );
            }
          } else {
            lock.lockedEntityId = null;
            this.ui.hideTarget();
          }
        } else {
          this.ui.hideTarget();
        }
      }

      this.renderer.render();
    };

    // UI callbacks
    this.ui.pauseMenu.onResume(() => this.togglePause());
    this.ui.pauseMenu.onRestart(() => this.restart());
    this.ui.deathScreen.onRestart(() => this.restart());
    this.ui.controlsOverlay.onStart(() => {
      this.started = true;
      this.canvas.requestPointerLock();
    });

    // Start the loop
    this.loop.start(this.renderer.engine);
  }

  private togglePause(): void {
    if (!this.started) return;

    this.paused = !this.paused;
    if (this.paused) {
      this.loop.pause();
      this.ui.pauseMenu.show();
      document.exitPointerLock();
    } else {
      this.ui.pauseMenu.hide();
      this.loop.resume();
      this.canvas.requestPointerLock();
    }
  }

  private onPlayerDeath(): void {
    this.loop.pause();
    this.ui.deathScreen.show();
    document.exitPointerLock();
  }

  private restart(): void {
    window.location.reload();
  }

  dispose(): void {
    this.ui.dispose();
    this.renderer.dispose();
  }
}

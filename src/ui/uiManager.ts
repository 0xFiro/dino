import { HUD } from './hud';
import { PauseMenu } from './pauseMenu';
import { ControlsOverlay } from './controlsOverlay';
import { DeathScreen } from './deathScreen';
import type { HealthComponent } from '../components/health';
import type { StaminaComponent } from '../components/stamina';
import type { CombatComponent } from '../components/combat';

export class UIManager {
  readonly hud: HUD;
  readonly pauseMenu: PauseMenu;
  readonly controlsOverlay: ControlsOverlay;
  readonly deathScreen: DeathScreen;

  constructor(root: HTMLElement) {
    this.hud = new HUD(root);
    this.pauseMenu = new PauseMenu(root);
    this.controlsOverlay = new ControlsOverlay(root);
    this.deathScreen = new DeathScreen(root);
  }

  updateHUD(
    playerHealth: HealthComponent,
    playerStamina: StaminaComponent,
    combat: CombatComponent,
  ): void {
    this.hud.updatePlayerHP(playerHealth.hp, playerHealth.maxHp);
    this.hud.updateStamina(playerStamina.stamina, playerStamina.maxStamina);
    this.hud.updateCooldowns(
      combat.normalCooldownTimer,
      combat.specialCooldownTimer,
      combat.normalCooldown,
      combat.specialCooldown,
    );
  }

  showTargetHP(name: string, hp: number, maxHp: number): void {
    this.hud.showTarget(name, hp, maxHp);
  }

  hideTarget(): void {
    this.hud.hideTarget();
  }

  dispose(): void {
    this.hud.dispose();
    this.pauseMenu.dispose();
    this.controlsOverlay.dispose();
    this.deathScreen.dispose();
  }
}

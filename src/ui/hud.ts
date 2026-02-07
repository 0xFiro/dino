export class HUD {
  private container: HTMLDivElement;
  private playerHPFill: HTMLDivElement;
  private playerHPText: HTMLSpanElement;
  private staminaFill: HTMLDivElement;
  private targetContainer: HTMLDivElement;
  private targetHPFill: HTMLDivElement;
  private targetName: HTMLSpanElement;
  private normalCdFill: HTMLDivElement;
  private specialCdFill: HTMLDivElement;
  private normalCdText: HTMLSpanElement;
  private specialCdText: HTMLSpanElement;
  private crosshair: HTMLDivElement;

  constructor(root: HTMLElement) {
    this.container = document.createElement('div');
    this.container.id = 'hud';
    this.container.innerHTML = `
      <style>
        #hud {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          pointer-events: none;
          user-select: none;
        }
        .hud-bar-container {
          position: absolute;
          background: rgba(0,0,0,0.6);
          border-radius: 6px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.15);
        }
        .hud-bar-fill {
          height: 100%;
          transition: width 0.15s ease-out;
          border-radius: 4px;
        }
        .hud-bar-text {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          color: white;
          font-size: 11px;
          font-weight: 700;
          text-shadow: 0 1px 2px rgba(0,0,0,0.8);
        }
        #player-hp-container {
          top: 20px; left: 20px;
          width: 220px; height: 22px;
        }
        #player-hp-fill {
          background: linear-gradient(90deg, #e74c3c, #2ecc71);
          background-size: 220px 100%;
        }
        #stamina-container {
          top: 48px; left: 20px;
          width: 180px; height: 14px;
        }
        #stamina-fill {
          background: linear-gradient(90deg, #f39c12, #f1c40f);
        }
        #target-container {
          top: 20px; left: 50%; transform: translateX(-50%);
          text-align: center;
          display: none;
        }
        #target-name {
          color: #ff6b6b;
          font-size: 13px;
          font-weight: 700;
          text-shadow: 0 1px 3px rgba(0,0,0,0.8);
          display: block;
          margin-bottom: 4px;
        }
        #target-hp-bar {
          width: 180px; height: 16px;
          background: rgba(0,0,0,0.6);
          border-radius: 4px;
          overflow: hidden;
          display: inline-block;
          border: 1px solid rgba(255,255,255,0.15);
        }
        #target-hp-fill {
          height: 100%;
          background: linear-gradient(90deg, #e74c3c, #e67e22);
          transition: width 0.15s ease-out;
          border-radius: 3px;
        }
        #cooldowns {
          position: absolute;
          bottom: 30px; left: 50%; transform: translateX(-50%);
          display: flex; gap: 12px;
        }
        .cd-box {
          width: 50px; height: 50px;
          background: rgba(0,0,0,0.6);
          border-radius: 8px;
          border: 2px solid rgba(255,255,255,0.2);
          position: relative;
          overflow: hidden;
        }
        .cd-fill {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          background: rgba(100,149,237,0.5);
          transition: height 0.1s linear;
        }
        .cd-label {
          position: absolute;
          top: 50%; left: 50%; transform: translate(-50%, -50%);
          color: white;
          font-size: 10px;
          font-weight: 700;
          text-shadow: 0 1px 2px rgba(0,0,0,0.8);
          z-index: 1;
        }
        .cd-key {
          position: absolute;
          bottom: 2px; right: 4px;
          color: rgba(255,255,255,0.4);
          font-size: 8px;
        }
        #crosshair {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 6px; height: 6px;
          border: 1px solid rgba(255,255,255,0.6);
          border-radius: 50%;
        }
      </style>

      <div id="player-hp-container" class="hud-bar-container">
        <div id="player-hp-fill" class="hud-bar-fill" style="width:100%"></div>
        <span class="hud-bar-text" id="player-hp-text">100 / 100</span>
      </div>

      <div id="stamina-container" class="hud-bar-container">
        <div id="stamina-fill" class="hud-bar-fill" style="width:100%"></div>
      </div>

      <div id="target-container">
        <span id="target-name">Raptor</span>
        <div id="target-hp-bar">
          <div id="target-hp-fill" style="width:100%"></div>
        </div>
      </div>

      <div id="cooldowns">
        <div class="cd-box">
          <div class="cd-fill" id="normal-cd-fill" style="height:0%"></div>
          <span class="cd-label" id="normal-cd-text">LMB</span>
          <span class="cd-key">Bite</span>
        </div>
        <div class="cd-box">
          <div class="cd-fill" id="special-cd-fill" style="height:0%"></div>
          <span class="cd-label" id="special-cd-text">RMB</span>
          <span class="cd-key">Roar</span>
        </div>
      </div>

      <div id="crosshair"></div>
    `;
    root.appendChild(this.container);

    this.playerHPFill = this.container.querySelector('#player-hp-fill')!;
    this.playerHPText = this.container.querySelector('#player-hp-text')!;
    this.staminaFill = this.container.querySelector('#stamina-fill')!;
    this.targetContainer = this.container.querySelector('#target-container')!;
    this.targetHPFill = this.container.querySelector('#target-hp-fill')!;
    this.targetName = this.container.querySelector('#target-name')!;
    this.normalCdFill = this.container.querySelector('#normal-cd-fill')!;
    this.specialCdFill = this.container.querySelector('#special-cd-fill')!;
    this.normalCdText = this.container.querySelector('#normal-cd-text')!;
    this.specialCdText = this.container.querySelector('#special-cd-text')!;
    this.crosshair = this.container.querySelector('#crosshair')!;
  }

  updatePlayerHP(current: number, max: number): void {
    const pct = Math.max(0, (current / max) * 100);
    this.playerHPFill.style.width = `${pct}%`;
    this.playerHPText.textContent = `${Math.ceil(current)} / ${max}`;

    // Color based on HP percentage
    if (pct > 60) {
      this.playerHPFill.style.background = '#2ecc71';
    } else if (pct > 30) {
      this.playerHPFill.style.background = '#f39c12';
    } else {
      this.playerHPFill.style.background = '#e74c3c';
    }
  }

  updateStamina(current: number, max: number): void {
    const pct = Math.max(0, (current / max) * 100);
    this.staminaFill.style.width = `${pct}%`;
  }

  updateCooldowns(
    normalTimer: number,
    specialTimer: number,
    normalMax: number,
    specialMax: number,
  ): void {
    const normalPct = normalMax > 0 ? (normalTimer / normalMax) * 100 : 0;
    const specialPct = specialMax > 0 && specialMax < Infinity ? (specialTimer / specialMax) * 100 : 0;

    this.normalCdFill.style.height = `${normalPct}%`;
    this.specialCdFill.style.height = `${specialPct}%`;

    this.normalCdText.textContent = normalTimer > 0 ? normalTimer.toFixed(1) : 'LMB';
    this.specialCdText.textContent = specialTimer > 0 ? specialTimer.toFixed(1) : 'RMB';
  }

  showTarget(name: string, hp: number, maxHp: number): void {
    this.targetContainer.style.display = 'block';
    this.targetName.textContent = name;
    const pct = Math.max(0, (hp / maxHp) * 100);
    this.targetHPFill.style.width = `${pct}%`;
  }

  hideTarget(): void {
    this.targetContainer.style.display = 'none';
  }

  setCrosshairVisible(visible: boolean): void {
    this.crosshair.style.display = visible ? 'block' : 'none';
  }

  dispose(): void {
    this.container.remove();
  }
}

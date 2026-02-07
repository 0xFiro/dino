export class ControlsOverlay {
  private overlay: HTMLDivElement;

  constructor(root: HTMLElement) {
    this.overlay = document.createElement('div');
    this.overlay.id = 'controls-overlay';
    this.overlay.innerHTML = `
      <style>
        #controls-overlay {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: rgba(0,0,0,0.85);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 200;
          backdrop-filter: blur(6px);
        }
        #controls-overlay h1 {
          color: #f5e6d3;
          font-size: 42px;
          font-weight: 800;
          margin-bottom: 8px;
          letter-spacing: 4px;
        }
        #controls-overlay .subtitle {
          color: rgba(255,255,255,0.5);
          font-size: 14px;
          margin-bottom: 30px;
        }
        .controls-grid {
          display: grid;
          grid-template-columns: auto auto;
          gap: 8px 24px;
          margin-bottom: 30px;
        }
        .controls-grid .key {
          background: rgba(255,255,255,0.12);
          color: #f5e6d3;
          padding: 6px 14px;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 700;
          text-align: center;
          border: 1px solid rgba(255,255,255,0.15);
          font-family: monospace;
        }
        .controls-grid .desc {
          color: rgba(255,255,255,0.7);
          font-size: 14px;
          padding: 6px 0;
          display: flex;
          align-items: center;
        }
        .start-btn {
          background: linear-gradient(135deg, #4a7c59, #2ecc71);
          border: none;
          color: white;
          padding: 16px 48px;
          font-size: 20px;
          font-weight: 700;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s;
          pointer-events: auto;
          text-transform: uppercase;
          letter-spacing: 2px;
          box-shadow: 0 4px 15px rgba(46,204,113,0.3);
        }
        .start-btn:hover {
          transform: scale(1.08);
          box-shadow: 0 6px 25px rgba(46,204,113,0.5);
        }
      </style>
      <h1>DINO ROOM BRAWL</h1>
      <div class="subtitle">A miniature T-Rex fighting in a living room</div>
      <div class="controls-grid">
        <span class="key">W A S D</span><span class="desc">Move</span>
        <span class="key">Mouse</span><span class="desc">Look around</span>
        <span class="key">Space</span><span class="desc">Jump</span>
        <span class="key">Shift</span><span class="desc">Sprint</span>
        <span class="key">LMB</span><span class="desc">Bite attack</span>
        <span class="key">RMB</span><span class="desc">Roar shockwave</span>
        <span class="key">Tab</span><span class="desc">Lock target</span>
        <span class="key">Esc</span><span class="desc">Pause</span>
      </div>
      <button class="start-btn" id="start-btn">Click to Play</button>
    `;
    root.appendChild(this.overlay);
  }

  onStart(cb: () => void): void {
    this.overlay.querySelector('#start-btn')!.addEventListener('click', () => {
      this.hide();
      cb();
    });
  }

  show(): void {
    this.overlay.style.display = 'flex';
  }

  hide(): void {
    this.overlay.style.display = 'none';
  }

  dispose(): void {
    this.overlay.remove();
  }
}

export class PauseMenu {
  private overlay: HTMLDivElement;
  private _onResume: (() => void) | null = null;
  private _onRestart: (() => void) | null = null;

  constructor(root: HTMLElement) {
    this.overlay = document.createElement('div');
    this.overlay.id = 'pause-menu';
    this.overlay.innerHTML = `
      <style>
        #pause-menu {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: rgba(0,0,0,0.7);
          display: none;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 100;
          backdrop-filter: blur(4px);
        }
        #pause-menu h1 {
          color: #f5e6d3;
          font-size: 48px;
          font-weight: 800;
          margin-bottom: 40px;
          text-shadow: 0 2px 8px rgba(0,0,0,0.5);
          letter-spacing: 8px;
        }
        .pause-btn {
          background: rgba(255,255,255,0.1);
          border: 2px solid rgba(255,255,255,0.2);
          color: white;
          padding: 14px 40px;
          font-size: 18px;
          font-weight: 600;
          border-radius: 8px;
          cursor: pointer;
          margin: 8px;
          transition: all 0.2s;
          pointer-events: auto;
          min-width: 200px;
        }
        .pause-btn:hover {
          background: rgba(255,255,255,0.2);
          border-color: rgba(255,255,255,0.4);
          transform: scale(1.05);
        }
      </style>
      <h1>PAUSED</h1>
      <button class="pause-btn" id="resume-btn">Resume</button>
      <button class="pause-btn" id="restart-btn">Restart</button>
    `;
    root.appendChild(this.overlay);

    this.overlay.querySelector('#resume-btn')!.addEventListener('click', () => {
      this._onResume?.();
    });
    this.overlay.querySelector('#restart-btn')!.addEventListener('click', () => {
      this._onRestart?.();
    });
  }

  onResume(cb: () => void): void {
    this._onResume = cb;
  }

  onRestart(cb: () => void): void {
    this._onRestart = cb;
  }

  show(): void {
    this.overlay.style.display = 'flex';
  }

  hide(): void {
    this.overlay.style.display = 'none';
  }

  get visible(): boolean {
    return this.overlay.style.display === 'flex';
  }

  dispose(): void {
    this.overlay.remove();
  }
}

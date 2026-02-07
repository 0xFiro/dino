export class DeathScreen {
  private overlay: HTMLDivElement;
  private _onRestart: (() => void) | null = null;

  constructor(root: HTMLElement) {
    this.overlay = document.createElement('div');
    this.overlay.id = 'death-screen';
    this.overlay.innerHTML = `
      <style>
        #death-screen {
          position: absolute;
          top: 0; left: 0; width: 100%; height: 100%;
          background: rgba(139,0,0,0.6);
          display: none;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 150;
          backdrop-filter: blur(3px);
        }
        #death-screen h1 {
          color: #ff4444;
          font-size: 56px;
          font-weight: 900;
          margin-bottom: 16px;
          text-shadow: 0 0 30px rgba(255,0,0,0.5);
          letter-spacing: 6px;
        }
        #death-screen p {
          color: rgba(255,255,255,0.6);
          font-size: 16px;
          margin-bottom: 30px;
        }
        .death-btn {
          background: rgba(255,255,255,0.1);
          border: 2px solid rgba(255,68,68,0.4);
          color: #ff6b6b;
          padding: 14px 40px;
          font-size: 18px;
          font-weight: 600;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s;
          pointer-events: auto;
        }
        .death-btn:hover {
          background: rgba(255,68,68,0.2);
          transform: scale(1.05);
        }
      </style>
      <h1>YOU DIED</h1>
      <p>The tiny dinos got you...</p>
      <button class="death-btn" id="death-restart-btn">Try Again</button>
    `;
    root.appendChild(this.overlay);

    this.overlay.querySelector('#death-restart-btn')!.addEventListener('click', () => {
      this._onRestart?.();
    });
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

  dispose(): void {
    this.overlay.remove();
  }
}

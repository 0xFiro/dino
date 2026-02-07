export interface InputState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  jump: boolean;
  sprint: boolean;
  attackNormal: boolean;
  attackSpecial: boolean;
  lockTarget: boolean;
  pause: boolean;
  mouseDeltaX: number;
  mouseDeltaY: number;
}

export class InputManager {
  readonly state: InputState = {
    forward: false,
    backward: false,
    left: false,
    right: false,
    jump: false,
    sprint: false,
    attackNormal: false,
    attackSpecial: false,
    lockTarget: false,
    pause: false,
    mouseDeltaX: 0,
    mouseDeltaY: 0,
  };

  private keys = new Set<string>();
  private mouseDownThisFrame = new Set<number>();
  private _mouseDX = 0;
  private _mouseDY = 0;
  private _jumpPressed = false;
  private _tabPressed = false;
  private _escPressed = false;
  pointerLocked = false;

  constructor(canvas: HTMLCanvasElement) {
    document.addEventListener('keydown', (e) => {
      this.keys.add(e.code);
      if (e.code === 'Space') {
        e.preventDefault();
        this._jumpPressed = true;
      }
      if (e.code === 'Tab') {
        e.preventDefault();
        this._tabPressed = true;
      }
      if (e.code === 'Escape') {
        this._escPressed = true;
      }
    });

    document.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });

    canvas.addEventListener('mousedown', (e) => {
      this.mouseDownThisFrame.add(e.button);
      if (!this.pointerLocked) {
        canvas.requestPointerLock();
      }
    });

    canvas.addEventListener('mousemove', (e) => {
      if (this.pointerLocked) {
        this._mouseDX += e.movementX;
        this._mouseDY += e.movementY;
      }
    });

    canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    document.addEventListener('pointerlockchange', () => {
      this.pointerLocked = document.pointerLockElement === canvas;
    });
  }

  poll(): void {
    this.state.forward = this.keys.has('KeyW');
    this.state.backward = this.keys.has('KeyS');
    this.state.left = this.keys.has('KeyA');
    this.state.right = this.keys.has('KeyD');
    this.state.jump = this._jumpPressed;
    this.state.sprint = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
    this.state.attackNormal = this.mouseDownThisFrame.has(0);
    this.state.attackSpecial = this.mouseDownThisFrame.has(2);
    this.state.lockTarget = this._tabPressed;
    this.state.pause = this._escPressed;
    this.state.mouseDeltaX = this._mouseDX;
    this.state.mouseDeltaY = this._mouseDY;

    // Reset one-shot inputs
    this._mouseDX = 0;
    this._mouseDY = 0;
    this._jumpPressed = false;
    this._tabPressed = false;
    this._escPressed = false;
    this.mouseDownThisFrame.clear();
  }
}

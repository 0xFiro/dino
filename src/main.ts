import { Game } from './game';

async function main(): Promise<void> {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null;
  const uiRoot = document.getElementById('ui-root') as HTMLElement | null;

  if (!canvas || !uiRoot) {
    console.error('Required DOM elements not found: #game-canvas and #ui-root');
    return;
  }

  const game = new Game(canvas, uiRoot);

  try {
    await game.init();
  } catch (error) {
    console.error('Failed to initialize game:', error);

    // Show user-friendly error
    uiRoot.innerHTML = `
      <div style="
        position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
        color: white; text-align: center; font-family: system-ui;
      ">
        <h1 style="color: #e74c3c; margin-bottom: 16px;">Failed to Load</h1>
        <p style="color: rgba(255,255,255,0.6);">
          Could not initialize the game engine.<br>
          Please try a modern browser with WebGL2 support.
        </p>
        <p style="color: rgba(255,255,255,0.4); font-size: 12px; margin-top: 12px;">
          ${error instanceof Error ? error.message : 'Unknown error'}
        </p>
      </div>
    `;
  }
}

main();

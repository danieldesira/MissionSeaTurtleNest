import { game } from "../singletons/Game";
import { handleBackToMainMenu, showGamePausedDialog } from "../ui/gameplay";

export const setupKeyboardControls = () => {
  const controls: Record<
    "up" | "down" | "left" | "right",
    { keys: string[]; action: () => void }
  > = {
    up: { keys: ["w", "W", "ArrowUp"], action: () => game.turtle.moveUp() },
    down: {
      keys: ["s", "S", "ArrowDown"],
      action: () => game.turtle.moveDown(),
    },
    left: {
      keys: ["a", "A", "ArrowLeft"],
      action: () => game.turtle.moveLeft(),
    },
    right: {
      keys: ["d", "D", "ArrowRight"],
      action: () => game.turtle.moveRight(),
    },
  };

  document.addEventListener("keydown", (event: KeyboardEvent) => {
    if (!game.isPaused && game.isGameScreenActive) {
      handleKey(event.key);
    }
  });

  const handleKey = (pressedKey: string) => {
    const control = Object.values(controls).find(({ keys }) =>
      keys.includes(pressedKey),
    );
    // Call the method 5 times to make up for slower triggering of keyboard events
    for (let i = 1; i <= 5; i++) {
      control?.action();
    }
  };
};

const gamepadButtonIndices = {
  up: 12,
  down: 13,
  left: 14,
  right: 15,
  cross: 0,
  options: 9,
};

export const checkIfGamePadButtonPressed = () => {
  for (const gamepad of navigator.getGamepads()) {
    if (gamepad) {
      if (gamepad.buttons[gamepadButtonIndices.up].pressed) {
        game.turtle.moveUp();
      } else if (gamepad.buttons[gamepadButtonIndices.left].pressed) {
        game.turtle.moveLeft();
      } else if (gamepad.buttons[gamepadButtonIndices.down].pressed) {
        game.turtle.moveDown();
      } else if (gamepad.buttons[gamepadButtonIndices.right].pressed) {
        game.turtle.moveRight();
      } else if (gamepad.buttons[gamepadButtonIndices.cross].pressed) {
        showGamePausedDialog();
      } else if (gamepad.buttons[gamepadButtonIndices.options].pressed) {
        handleBackToMainMenu();
      }
    }
  }
};

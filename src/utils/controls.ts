import { game } from "../singletons/Game";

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

export const checkIfGamePadButtonPressed = () => {
  const buttonIndices = {
    up: 12,
    down: 13,
    left: 14,
    right: 15,
  };

  for (const gamepad of navigator.getGamepads()) {
    if (gamepad) {
      if (gamepad.buttons[buttonIndices.up].pressed) {
        game.turtle.moveUp();
      } else if (gamepad.buttons[buttonIndices.left].pressed) {
        game.turtle.moveLeft();
      } else if (gamepad.buttons[buttonIndices.down].pressed) {
        game.turtle.moveDown();
      } else if (gamepad.buttons[buttonIndices.right].pressed) {
        game.turtle.moveRight();
      }
    }
  }
};

/**
 * Randomises true or false.
 * @returns Random boolean
 * @author Daniel Desira
 */
export const generateRandomBit = () => !!Math.round(Math.random());

/**
 * Resizes canvas while taking the background size in
 * consideration.
 * @param canvas The canvas element
 * @author Daniel Desira
 */
export const resizeCanvas = (
  canvas: HTMLCanvasElement,
  bgImg: HTMLImageElement,
) => {
  if (canvas) {
    const { width: bgWidth, height: bgHeight } = bgImg;
    canvas.width = Math.min(window.innerWidth, bgWidth);
    canvas.height = Math.min(window.innerHeight, bgHeight);
  }
};

/**
 * Wrapper for the native ``vibrate`` method, only available on mobile browsers.
 * Vibration duration fixed at 300ms.
 * @author Daniel Desira
 */
export const vibrate = () => {
  const duration = 300;
  if (navigator.vibrate) {
    navigator.vibrate(duration);
  }
  for (const gamepad of navigator.getGamepads()) {
    if (gamepad?.vibrationActuator?.playEffect) {
      gamepad?.vibrationActuator?.playEffect("dual-rumble", {
        duration: duration,
        strongMagnitude: 1.0,
        weakMagnitude: 1.0,
      });
    }
  }
};

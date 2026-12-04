const MOVEMENT_KEYS = new Set([
  "w",
  "a",
  "s",
  "d",
  "arrowup",
  "arrowleft",
  "arrowdown",
  "arrowright",
]);

export class InputController {
  constructor() {
    this.pressedKeys = new Set();
    this.virtualDirection = { x: 0, z: 0 };
    this.isEnabled = true;
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleKeyUp = this.handleKeyUp.bind(this);
    this.clearInput = this.clearInput.bind(this);
    this.handleVisibilityChange = this.handleVisibilityChange.bind(this);

    window.addEventListener("keydown", this.handleKeyDown);
    window.addEventListener("keyup", this.handleKeyUp);
    window.addEventListener("blur", this.clearInput);
    document.addEventListener("visibilitychange", this.handleVisibilityChange);
  }

  handleKeyDown(event) {
    const key = event.key.toLowerCase();

    if (!MOVEMENT_KEYS.has(key)) {
      return;
    }

    event.preventDefault();

    if (!this.isEnabled) {
      return;
    }

    this.pressedKeys.add(key);
  }

  handleKeyUp(event) {
    const key = event.key.toLowerCase();

    if (!MOVEMENT_KEYS.has(key)) {
      return;
    }

    event.preventDefault();
    this.pressedKeys.delete(key);
  }

  handleVisibilityChange() {
    if (document.visibilityState === "hidden") {
      this.clearInput();
    }
  }

  clearInput() {
    this.pressedKeys.clear();
    this.virtualDirection = { x: 0, z: 0 };
  }

  setVirtualDirection(x, z) {
    if (!this.isEnabled) {
      return;
    }

    this.virtualDirection = { x, z };
  }

  disable() {
    this.isEnabled = false;
    this.clearInput();
  }

  getMovementDirection() {
    if (!this.isEnabled) {
      return { x: 0, z: 0 };
    }

    let x = this.virtualDirection.x;
    let z = this.virtualDirection.z;

    if (this.pressedKeys.has("a") || this.pressedKeys.has("arrowleft")) {
      x -= 1;
    }
    if (this.pressedKeys.has("d") || this.pressedKeys.has("arrowright")) {
      x += 1;
    }
    if (this.pressedKeys.has("w") || this.pressedKeys.has("arrowup")) {
      z -= 1;
    }
    if (this.pressedKeys.has("s") || this.pressedKeys.has("arrowdown")) {
      z += 1;
    }

    const directionLength = Math.hypot(x, z);

    if (directionLength === 0) {
      return { x: 0, z: 0 };
    }

    return {
      x: x / directionLength,
      z: z / directionLength,
    };
  }

  dispose() {
    window.removeEventListener("keydown", this.handleKeyDown);
    window.removeEventListener("keyup", this.handleKeyUp);
    window.removeEventListener("blur", this.clearInput);
    document.removeEventListener(
      "visibilitychange",
      this.handleVisibilityChange
    );
    this.clearInput();
  }
}

export class VirtualJoystick {
  constructor(container, inputController) {
    this.container = container;
    this.inputController = inputController;
    this.pointerId = null;
    this.offset = { x: 0, y: 0 };

    this.element = document.createElement("button");
    this.element.className = "virtual-joystick";
    this.element.type = "button";
    this.element.setAttribute("aria-label", "Movement joystick");
    this.element.setAttribute("aria-hidden", "true");
    this.element.tabIndex = -1;

    this.knob = document.createElement("span");
    this.knob.className = "virtual-joystick__knob";
    this.element.append(this.knob);
    this.container.append(this.element);

    this.handlePointerDown = this.handlePointerDown.bind(this);
    this.handlePointerMove = this.handlePointerMove.bind(this);
    this.handlePointerUp = this.handlePointerUp.bind(this);
    this.handleLostPointerCapture = this.handleLostPointerCapture.bind(this);
    this.handleWindowBlur = this.handleWindowBlur.bind(this);
    this.handleVisibilityChange = this.handleVisibilityChange.bind(this);

    this.element.addEventListener("pointerdown", this.handlePointerDown);
    this.element.addEventListener("pointermove", this.handlePointerMove);
    this.element.addEventListener("pointerup", this.handlePointerUp);
    this.element.addEventListener("pointercancel", this.handlePointerUp);
    this.element.addEventListener(
      "lostpointercapture",
      this.handleLostPointerCapture
    );
    window.addEventListener("blur", this.handleWindowBlur);
    document.addEventListener("visibilitychange", this.handleVisibilityChange);
  }

  handlePointerDown(event) {
    if (!this.inputController.isEnabled || this.pointerId !== null) {
      return;
    }

    event.preventDefault();
    this.pointerId = event.pointerId;
    this.element.setPointerCapture(event.pointerId);
    this.updateDirection(event);
  }

  handlePointerMove(event) {
    if (event.pointerId !== this.pointerId) {
      return;
    }

    if (!this.inputController.isEnabled) {
      this.reset();
      return;
    }

    event.preventDefault();
    this.updateDirection(event);
  }

  handlePointerUp(event) {
    if (event.pointerId === this.pointerId) {
      this.reset();
    }
  }

  handleLostPointerCapture(event) {
    if (event.pointerId === this.pointerId) {
      this.reset();
    }
  }

  handleWindowBlur() {
    this.reset();
  }

  handleVisibilityChange() {
    if (document.visibilityState === "hidden") {
      this.reset();
    }
  }

  updateDirection(event) {
    const bounds = this.element.getBoundingClientRect();
    const maxOffset = (bounds.width - this.knob.offsetWidth) / 2;
    if (maxOffset <= 0) {
      this.reset();
      return;
    }

    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;
    let x = event.clientX - centerX;
    let y = event.clientY - centerY;
    const distance = Math.hypot(x, y);

    if (distance > maxOffset) {
      x = (x / distance) * maxOffset;
      y = (y / distance) * maxOffset;
    }

    this.offset = { x, y };
    this.knob.style.transform = `translate(${x}px, ${y}px)`;
    this.inputController.setVirtualDirection(x / maxOffset, y / maxOffset);
  }

  reset() {
    this.pointerId = null;
    this.offset = { x: 0, y: 0 };
    this.knob.style.transform = "translate(0, 0)";
    this.inputController.setVirtualDirection(0, 0);
  }

  dispose() {
    this.reset();
    this.element.removeEventListener("pointerdown", this.handlePointerDown);
    this.element.removeEventListener("pointermove", this.handlePointerMove);
    this.element.removeEventListener("pointerup", this.handlePointerUp);
    this.element.removeEventListener("pointercancel", this.handlePointerUp);
    this.element.removeEventListener(
      "lostpointercapture",
      this.handleLostPointerCapture
    );
    window.removeEventListener("blur", this.handleWindowBlur);
    document.removeEventListener(
      "visibilitychange",
      this.handleVisibilityChange
    );
    this.element.remove();
  }
}

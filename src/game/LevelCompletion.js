export class LevelCompletion {
  constructor(container, inputController, playerRigidBody) {
    this.container = container;
    this.inputController = inputController;
    this.playerRigidBody = playerRigidBody;
    this.isCompleted = false;
  }

  complete() {
    if (this.isCompleted) {
      return false;
    }

    this.isCompleted = true;
    this.inputController.disable();

    const verticalVelocity = this.playerRigidBody.linvel().y;
    this.playerRigidBody.setLinvel(
      { x: 0, y: verticalVelocity, z: 0 },
      true
    );
    this.playerRigidBody.setAngvel({ x: 0, y: 0, z: 0 }, true);

    const completionMessage = document.createElement("div");
    completionMessage.className = "level-completed";
    completionMessage.setAttribute("role", "status");
    completionMessage.setAttribute("aria-live", "polite");
    completionMessage.textContent = "LEVEL COMPLETED";
    this.container.append(completionMessage);

    return true;
  }
}

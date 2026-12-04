const MAX_HORIZONTAL_SPEED = 4;
const HORIZONTAL_ACCELERATION = 16;

export class PlayerMovementController {
  constructor(playerRigidBody, inputController) {
    this.playerRigidBody = playerRigidBody;
    this.inputController = inputController;
  }

  update(fixedTimeStep) {
    const direction = this.inputController.getMovementDirection();
    const currentVelocity = this.playerRigidBody.linvel();
    const targetVelocityX = direction.x * MAX_HORIZONTAL_SPEED;
    const targetVelocityZ = direction.z * MAX_HORIZONTAL_SPEED;
    const velocityChangeX = targetVelocityX - currentVelocity.x;
    const velocityChangeZ = targetVelocityZ - currentVelocity.z;
    const velocityChangeLength = Math.hypot(velocityChangeX, velocityChangeZ);
    const maximumChange = HORIZONTAL_ACCELERATION * fixedTimeStep;
    const changeScale =
      velocityChangeLength > maximumChange
        ? maximumChange / velocityChangeLength
        : 1;

    this.playerRigidBody.setLinvel(
      {
        x: currentVelocity.x + velocityChangeX * changeScale,
        y: currentVelocity.y,
        z: currentVelocity.z + velocityChangeZ * changeScale,
      },
      true
    );
  }
}

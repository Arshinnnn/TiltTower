import * as THREE from "three";

const DEFAULT_SETTINGS = {
  followDistance: 6.5,
  cameraHeight: 3,
  lookAheadOffset: { x: 0, y: 0.25, z: -1.25 },
  smoothingSpeed: 6,
};

export class ThirdPersonCamera {
  constructor(camera, player, settings = {}) {
    this.camera = camera;
    this.player = player;
    this.settings = {
      ...DEFAULT_SETTINGS,
      ...settings,
      lookAheadOffset: new THREE.Vector3(
        settings.lookAheadOffset?.x ?? DEFAULT_SETTINGS.lookAheadOffset.x,
        settings.lookAheadOffset?.y ?? DEFAULT_SETTINGS.lookAheadOffset.y,
        settings.lookAheadOffset?.z ?? DEFAULT_SETTINGS.lookAheadOffset.z
      ),
    };

    this.desiredPosition = new THREE.Vector3();
    this.desiredLookTarget = new THREE.Vector3();
    this.smoothedLookTarget = new THREE.Vector3();
    this.isInitialized = false;

    this.update(0);
  }

  update(deltaTime) {
    this.desiredPosition.set(
      this.player.position.x,
      this.player.position.y + this.settings.cameraHeight,
      this.player.position.z + this.settings.followDistance
    );
    this.desiredLookTarget
      .copy(this.player.position)
      .add(this.settings.lookAheadOffset);

    if (!this.isInitialized) {
      this.camera.position.copy(this.desiredPosition);
      this.smoothedLookTarget.copy(this.desiredLookTarget);
      this.isInitialized = true;
    } else {
      const smoothingAmount =
        1 - Math.exp(-this.settings.smoothingSpeed * Math.max(deltaTime, 0));
      this.camera.position.lerp(this.desiredPosition, smoothingAmount);
      this.smoothedLookTarget.lerp(
        this.desiredLookTarget,
        smoothingAmount
      );
    }

    this.camera.lookAt(this.smoothedLookTarget);
  }
}

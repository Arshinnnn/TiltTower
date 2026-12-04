import * as THREE from "three";
import { ThirdPersonCamera } from "../camera/ThirdPersonCamera.js";
import { InputController } from "../controls/InputController.js";
import { VirtualJoystick } from "../controls/VirtualJoystick.js";
import { LevelCompletion } from "./LevelCompletion.js";
import { createLevel } from "../level/createLevel.js";
import { createObstacles } from "../level/createObstacles.js";
import { createFinishLine } from "../level/createFinishLine.js";
import { createPlayer } from "../player/createPlayer.js";
import { PlayerMovementController } from "../player/PlayerMovementController.js";
import { createPlayerPhysics } from "../player/createPlayerPhysics.js";
import { createPhysicsWorld } from "../physics/createPhysicsWorld.js";

export async function createGame(container) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#172033");

  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.domElement.setAttribute("aria-label", "TiltTower 3D player ball");
  container.appendChild(renderer.domElement);

  const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x334155, 0.7);
  scene.add(hemisphereLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
  directionalLight.position.set(3, 4, 5);
  directionalLight.castShadow = true;
  scene.add(directionalLight);

  const playerBall = createPlayer(scene);
  const followCamera = new ThirdPersonCamera(camera, playerBall);

  const physicsWorld = await createPhysicsWorld();
  await createLevel(scene, physicsWorld);
  await createObstacles(scene, physicsWorld);
  const finishSensor = await createFinishLine(scene, physicsWorld);
  const playerRigidBody = await createPlayerPhysics(physicsWorld, playerBall);
  const inputController = new InputController();
  new VirtualJoystick(container, inputController);
  const movementController = new PlayerMovementController(
    playerRigidBody,
    inputController
  );
  const levelCompletion = new LevelCompletion(
    container,
    inputController,
    playerRigidBody
  );
  const playerCollider = playerRigidBody.collider(0);

  function resizeRenderer() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
  }

  window.addEventListener("resize", resizeRenderer);

  const fixedTimeStep = physicsWorld.timestep;
  let timeAccumulator = 0;
  let previousFrameTime = null;

  function animate(frameTimeMilliseconds) {
    requestAnimationFrame(animate);
    const elapsedSeconds =
      previousFrameTime === null
        ? 0
        : Math.min((frameTimeMilliseconds - previousFrameTime) / 1000, 0.1);

    if (previousFrameTime !== null) {
      timeAccumulator += elapsedSeconds;

      while (timeAccumulator >= fixedTimeStep) {
        movementController.update(fixedTimeStep);
        physicsWorld.step();

        if (
          !levelCompletion.isCompleted &&
          physicsWorld.intersectionPair(playerCollider, finishSensor)
        ) {
          levelCompletion.complete();
        }

        timeAccumulator -= fixedTimeStep;
      }
    }

    previousFrameTime = frameTimeMilliseconds;

    const bodyPosition = playerRigidBody.translation();
    const bodyRotation = playerRigidBody.rotation();
    playerBall.position.set(bodyPosition.x, bodyPosition.y, bodyPosition.z);
    playerBall.quaternion.set(
      bodyRotation.x,
      bodyRotation.y,
      bodyRotation.z,
      bodyRotation.w
    );

    followCamera.update(elapsedSeconds);
    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
}

import * as THREE from "three";
import { createPlayer } from "../player/createPlayer.js";
import { createPlayerPhysics } from "../player/createPlayerPhysics.js";
import {
  createGroundPhysics,
  GROUND_SIZE,
  GROUND_TOP,
} from "../physics/createGroundPhysics.js";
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
  camera.position.set(0, 2.5, 5.5);
  camera.lookAt(0, 0.4, 0);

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

  const groundGeometry = new THREE.PlaneGeometry(GROUND_SIZE, GROUND_SIZE);
  const groundMaterial = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.85,
  });
  const groundPlane = new THREE.Mesh(groundGeometry, groundMaterial);
  groundPlane.rotation.x = -Math.PI / 2;
  groundPlane.position.y = GROUND_TOP;
  groundPlane.receiveShadow = true;
  scene.add(groundPlane);

  const playerBall = createPlayer(scene);

  const physicsWorld = await createPhysicsWorld();
  await createGroundPhysics(physicsWorld);
  const playerRigidBody = await createPlayerPhysics(physicsWorld, playerBall);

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

    if (previousFrameTime !== null) {
      const elapsedSeconds = Math.min(
        (frameTimeMilliseconds - previousFrameTime) / 1000,
        0.1
      );
      timeAccumulator += elapsedSeconds;

      while (timeAccumulator >= fixedTimeStep) {
        physicsWorld.step();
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

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
}

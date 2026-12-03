import * as THREE from "three";

export function createPlayer(scene) {
  const ballGeometry = new THREE.SphereGeometry(0.65, 48, 32);
  const ballMaterial = new THREE.MeshStandardMaterial({
    color: 0xffb347,
    roughness: 0.3,
    metalness: 0.05,
  });
  const playerBall = new THREE.Mesh(ballGeometry, ballMaterial);

  playerBall.position.set(0, 0.9, 0);
  playerBall.castShadow = true;
  scene.add(playerBall);

  return playerBall;
}

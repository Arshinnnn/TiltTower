import * as THREE from "three";
import { PLATFORM_TOP } from "./createLevel.js";

const WARNING_COLOR = 0xff4d4d;

export const OBSTACLE_LAYOUT = [
  {
    type: "block",
    x: -0.9,
    z: -5.8,
    width: 0.8,
    height: 1,
    depth: 0.8,
  },
  {
    type: "pillar",
    x: 0.9,
    z: -10.9,
    width: 0.7,
    height: 1.8,
    depth: 0.7,
  },
  {
    type: "block",
    x: -0.85,
    z: -16,
    width: 0.8,
    height: 1.2,
    depth: 0.8,
  },
];

export async function createObstacles(scene, physicsWorld) {
  const RAPIER = await import("@dimforge/rapier3d");
  const obstacleMaterial = new THREE.MeshStandardMaterial({
    color: WARNING_COLOR,
    roughness: 0.7,
    flatShading: true,
  });

  for (const obstacle of OBSTACLE_LAYOUT) {
    const centerY = PLATFORM_TOP + obstacle.height / 2;
    const obstacleGeometry = new THREE.BoxGeometry(
      obstacle.width,
      obstacle.height,
      obstacle.depth
    );
    const obstacleMesh = new THREE.Mesh(obstacleGeometry, obstacleMaterial);
    obstacleMesh.position.set(obstacle.x, centerY, obstacle.z);
    obstacleMesh.castShadow = true;
    obstacleMesh.receiveShadow = true;
    scene.add(obstacleMesh);

    const obstacleBody = physicsWorld.createRigidBody(
      RAPIER.RigidBodyDesc.fixed().setTranslation(
        obstacle.x,
        centerY,
        obstacle.z
      )
    );
    const obstacleCollider = RAPIER.ColliderDesc.cuboid(
      obstacle.width / 2,
      obstacle.height / 2,
      obstacle.depth / 2
    );

    physicsWorld.createCollider(obstacleCollider, obstacleBody);
  }
}

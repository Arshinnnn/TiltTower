import * as THREE from "three";

export const PLATFORM_TOP = 0.8;
const PLATFORM_THICKNESS = 0.5;
const PLATFORM_CENTER_Y = PLATFORM_TOP - PLATFORM_THICKNESS / 2;

export const PLATFORM_LAYOUT = [
  { x: 0, z: 0, width: 5, depth: 5, color: 0x3f777a },
  { x: 0, z: -5.8, width: 3.6, depth: 3.6, color: 0x64748b },
  { x: 0, z: -10.9, width: 3.6, depth: 3.6, color: 0x64748b },
  { x: 0, z: -16.0, width: 3.6, depth: 3.6, color: 0x64748b },
  { x: 0, z: -21.1, width: 3.6, depth: 3.6, color: 0x64748b },
];

export async function createLevel(scene, physicsWorld) {
  const RAPIER = await import("@dimforge/rapier3d");

  for (const platform of PLATFORM_LAYOUT) {
    const platformGeometry = new THREE.BoxGeometry(
      platform.width,
      PLATFORM_THICKNESS,
      platform.depth
    );
    const platformMaterial = new THREE.MeshStandardMaterial({
      color: platform.color,
      roughness: 0.85,
      flatShading: true,
    });
    const platformMesh = new THREE.Mesh(platformGeometry, platformMaterial);
    platformMesh.position.set(
      platform.x,
      PLATFORM_CENTER_Y,
      platform.z
    );
    platformMesh.castShadow = true;
    platformMesh.receiveShadow = true;
    scene.add(platformMesh);

    const platformBody = physicsWorld.createRigidBody(
      RAPIER.RigidBodyDesc.fixed().setTranslation(
        platform.x,
        PLATFORM_CENTER_Y,
        platform.z
      )
    );
    const platformCollider = RAPIER.ColliderDesc.cuboid(
      platform.width / 2,
      PLATFORM_THICKNESS / 2,
      platform.depth / 2
    ).setFriction(0.8);

    physicsWorld.createCollider(platformCollider, platformBody);
  }
}

export const GROUND_SIZE = 20;
export const GROUND_TOP = 0;

const GROUND_THICKNESS = 1;

export async function createGroundPhysics(physicsWorld) {
  const RAPIER = await import("@dimforge/rapier3d");
  const groundBody = physicsWorld.createRigidBody(
    RAPIER.RigidBodyDesc.fixed().setTranslation(
      0,
      GROUND_TOP - GROUND_THICKNESS / 2,
      0
    )
  );
  const groundCollider = RAPIER.ColliderDesc.cuboid(
    GROUND_SIZE / 2,
    GROUND_THICKNESS / 2,
    GROUND_SIZE / 2
  ).setFriction(0.8);

  physicsWorld.createCollider(groundCollider, groundBody);

  return groundBody;
}

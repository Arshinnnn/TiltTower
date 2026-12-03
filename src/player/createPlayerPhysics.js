export async function createPlayerPhysics(physicsWorld, playerMesh) {
  const RAPIER = await import("@dimforge/rapier3d");
  const colliderRadius = playerMesh.geometry.parameters.radius;
  const rigidBodyDescription = RAPIER.RigidBodyDesc.dynamic().setTranslation(
    playerMesh.position.x,
    playerMesh.position.y,
    playerMesh.position.z
  );
  const playerRigidBody = physicsWorld.createRigidBody(rigidBodyDescription);
  const playerCollider = RAPIER.ColliderDesc.ball(colliderRadius)
    .setFriction(0.7)
    .setRestitution(0.05);

  physicsWorld.createCollider(playerCollider, playerRigidBody);

  return playerRigidBody;
}

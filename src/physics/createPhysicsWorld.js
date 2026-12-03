export async function createPhysicsWorld() {
  // Rapier 0.21 loads its WebAssembly module with the package, so wait for the import.
  const RAPIER = await import("@dimforge/rapier3d");
  const physicsWorld = new RAPIER.World({ x: 0, y: -9.81, z: 0 });

  physicsWorld.timestep = 1 / 60;

  return physicsWorld;
}

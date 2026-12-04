import * as THREE from "three";
import { PLATFORM_TOP } from "./createLevel.js";

const FINISH_POSITION = { x: 0, z: -22.1 };
const GATE_HEIGHT = 2.2;
const POST_WIDTH = 0.3;
const POST_DEPTH = 0.3;
const POST_SPACING = 2.3;
const BEAM_HEIGHT = 0.3;
const BEAM_DEPTH = 0.35;
const SENSOR_HALF_WIDTH = 1;
const SENSOR_HALF_HEIGHT = 1.1;
const SENSOR_HALF_DEPTH = 0.35;

export async function createFinishLine(scene, physicsWorld) {
  const RAPIER = await import("@dimforge/rapier3d");
  const gate = new THREE.Group();
  const postMaterial = new THREE.MeshStandardMaterial({
    color: 0x22c55e,
    roughness: 0.65,
    flatShading: true,
  });
  const beamMaterial = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    roughness: 0.65,
    flatShading: true,
  });

  for (const side of [-1, 1]) {
    const post = new THREE.Mesh(
      new THREE.BoxGeometry(POST_WIDTH, GATE_HEIGHT, POST_DEPTH),
      postMaterial
    );
    post.position.set(
      FINISH_POSITION.x + side * (POST_SPACING / 2),
      PLATFORM_TOP + GATE_HEIGHT / 2,
      FINISH_POSITION.z
    );
    post.castShadow = true;
    post.receiveShadow = true;
    gate.add(post);
  }

  const beam = new THREE.Mesh(
    new THREE.BoxGeometry(POST_SPACING + POST_WIDTH, BEAM_HEIGHT, BEAM_DEPTH),
    beamMaterial
  );
  beam.position.set(
    FINISH_POSITION.x,
    PLATFORM_TOP + GATE_HEIGHT - BEAM_HEIGHT / 2,
    FINISH_POSITION.z
  );
  beam.castShadow = true;
  beam.receiveShadow = true;
  gate.add(beam);
  scene.add(gate);

  const sensorBody = physicsWorld.createRigidBody(
    RAPIER.RigidBodyDesc.fixed().setTranslation(
      FINISH_POSITION.x,
      PLATFORM_TOP + GATE_HEIGHT / 2,
      FINISH_POSITION.z
    )
  );
  const finishSensor = RAPIER.ColliderDesc.cuboid(
    SENSOR_HALF_WIDTH,
    SENSOR_HALF_HEIGHT,
    SENSOR_HALF_DEPTH
  ).setSensor(true);

  return physicsWorld.createCollider(finishSensor, sensorBody);
}

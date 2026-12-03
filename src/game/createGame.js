import * as THREE from "three";

export function createGame(container) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#172033");

  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 5);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.domElement.setAttribute("aria-label", "Rotating 3D test cube");
  container.appendChild(renderer.domElement);

  const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x334155, 0.7);
  scene.add(hemisphereLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
  directionalLight.position.set(3, 4, 5);
  scene.add(directionalLight);

  const cubeGeometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
  const cubeMaterial = new THREE.MeshStandardMaterial({
    color: 0x62a8ff,
    roughness: 0.45,
  });
  const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
  cube.rotation.set(0.35, 0.55, 0.1);
  scene.add(cube);

  function resizeRenderer() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
  }

  window.addEventListener("resize", resizeRenderer);

  const timer = new THREE.Timer();
  timer.connect(document);

  function animate() {
    requestAnimationFrame(animate);
    timer.update();

    const deltaSeconds = timer.getDelta();
    cube.rotation.x += deltaSeconds * 0.3;
    cube.rotation.y += deltaSeconds * 0.5;

    renderer.render(scene, camera);
  }

  animate();
}

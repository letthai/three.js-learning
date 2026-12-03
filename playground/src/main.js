import * as THREE from "three";
import "./style.css";

// ==================================================
// 1. Scene
// ==================================================

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x16191d);

// ==================================================
// 2. Camera
// ==================================================

// PerspectiveCamera(fov, aspect, near, far)
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);

// Position the camera above the XZ plane
camera.position.set(5, 4, 5);

// Orient the camera toward the world origin
camera.lookAt(0, 0, 0);

// ==================================================
// 3. Renderer
// ==================================================

const renderer = new THREE.WebGLRenderer({
  antialias: true,
});

renderer.setSize(window.innerWidth, window.innerHeight);

document.body.appendChild(renderer.domElement);

// ==================================================
// 4. Geometry and Material
// ==================================================

// BoxGeometry(width, height, depth)
const geometry = new THREE.BoxGeometry(1, 1, 1);

// MeshStandardMaterial requires lighting
const material = new THREE.MeshStandardMaterial({
  color: 0x00ff00,
  // wireframe: true,
});

// ==================================================
// 5. Mesh and Transformations
// ==================================================

const cube = new THREE.Mesh(geometry, material);

// Rotation angles are measured in radians
cube.rotation.x = Math.PI / 3; // 60 degrees
cube.rotation.y = Math.PI / 6; // 30 degrees

// Set the initial position
cube.position.set(2, 1, 0);

// Translate the cube using vector addition
// add() mutates cube.position directly
cube.position.add(new THREE.Vector3(1, 2, 0));

scene.add(cube);

// ==================================================
// 6. Coordinate System Helpers
// ==================================================

// X: Red, Y: Green, Z: Blue
const axesHelper = new THREE.AxesHelper(3);
scene.add(axesHelper);

// Grid lies on the XZ plane at y = 0
// GridHelper(size, divisions)
const gridHelper = new THREE.GridHelper(10, 10);
scene.add(gridHelper);

// ==================================================
// 7. Lighting
// ==================================================

// Uniform ambient illumination
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);

scene.add(ambientLight);

// Directional illumination
const directionalLight = new THREE.DirectionalLight(0xffffff, 2);

directionalLight.position.set(3, 5, 2);

scene.add(directionalLight);

// ==================================================
// 8. Vector Visualization
// ==================================================

// Starting point of the vector
const origin = new THREE.Vector3(0, 0, 0);

// Calculate displacement from origin to cube
// clone() prevents mutation of cube.position
const displacement = cube.position.clone().sub(origin);

// Calculate magnitude before normalization
const length = displacement.length();

// A zero-length vector has no defined direction
if (length > 0) {
  // Convert displacement into a unit vector
  // Keep the original displacement unchanged
  const direction = displacement.clone().normalize();

  // ArrowHelper requires a normalized direction
  const arrow = new THREE.ArrowHelper(
    direction,
    origin,
    length,
    0xffaa00,
    0.3,
    0.15,
  );

  scene.add(arrow);

  console.log("Unit direction:", direction.toArray());
  console.log("Direction length:", direction.length());
}

// ==================================================
// 9. Debug Information
// ==================================================

console.log("Cube position:", cube.position.toArray());

console.log("Displacement:", displacement.toArray());

console.log("Vector length:", length);

console.log("Distance to origin:", cube.position.distanceTo(origin));

// ==================================================
// 10. Render
// ==================================================

renderer.render(scene, camera);

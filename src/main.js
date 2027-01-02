import './style.css'
import * as THREE from 'three'

//scene
const scene = new THREE.Scene();


// 3d object - mesh

// 1.geometry
const geometry = new THREE.BoxGeometry(1,1,1);

// 2.material
const material = new THREE.MeshBasicMaterial({ color : '#FF0000'});

// mesh
const cube = new THREE.Mesh(geometry,material);

/*

Transformation of 3D objects
1.Position change
cube.position.x = 4;
cube.position.set(1,2,1);

2.Scale
cube.scale.x = 2; and here y j keeps same>>
cube.scale.set(2,2,2);

3.Rotation
* unit => Radian
cube.rotatation.x = Math.PI / 3
cube.rotation.set(Math.PI / 3,Math.PI / 2 , Math.PI / 3)

*/

scene.add(cube)

//camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth/window.innerHeight,
  0.1,//near value
  100,//far value
);

camera .position.z=3;


// Renderer

const canvas = document.querySelector("#webgl");

const renderer = new THREE.WebGLRenderer({canvas:canvas}) //key-value same also write as ({ canvas }) ; at once

renderer.setSize(window.innerWidth , window.innerHeight);

// renderer ko on kardoo



//Animation

function animate() {
  cube.rotation.y += 0.1;
  renderer.render(scene,camera);

  requestAnimationFrame(animate);
}

animate();




//renderer.render(scene,camera);
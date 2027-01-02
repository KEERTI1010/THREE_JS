import './style.css'
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';


const size = {
  width : window.innerWidth,
  height : window.innerHeight
}

//scene
const scene = new THREE.Scene();

// Time as reference
//const clock = new THREE.Clock();
const timer = new THREE.Timer();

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
//cube.position.z = -5; // in OrthographicCamera this will not matters...no matter how much far or near value u put..it will stay constant

scene.add(cube)

//camera
// 1. PerspectiveCamera


const camera = new THREE.PerspectiveCamera(
  75,//Human Eye ka FOV
  //window.innerWidth/window.innerHeight,
 size. width / size.height,
  0.1,//near value
  100,//far value
);
camera .position.z=3;
camera.lookAt(0,0,0);//see at one center..moves cube but in one place



// 2. Orthographiccamera
/*
const camera = new THREE.OrthographicCamera(-2,2,2,-2,0.1,100);//(left bound,right,top,bottom,near value,far value)
camera .position.z=3;
*/


// Renderer

const canvas = document.querySelector("#webgl");

const renderer = new THREE.WebGLRenderer({canvas:canvas}) //key-value same also write as ({ canvas }) ; at once

renderer.setSize(size. width , size.height);

const controls = new OrbitControls(camera,renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.1; 


//to make responsive
window.addEventListener('resize',() => {
  size.width = window .innerWidth;
  size.height = window.innerHeight;

  camera.aspect = size.width / size.height;
  camera.updateProjectionMatrix();//correct,perfect cube dekrahaheee
  renderer.setSize(size. width , size.height);
  });

// renderer ko on kardoo



//Animation

function animate() {
  timer.update();
  controls.update();
  //const delta = clock.getElapsedTime();
  const delta = timer.getDelta();
  // cube.rotation.x += 0.1;
  cube.rotation.x += delta ;
  //cube.rotation.y += 0.012;//by this move slowly
  cube.rotation.y += delta ; // by this we can run cube in same speed at any monitors..using delta
  renderer.render(scene,camera);

  requestAnimationFrame(animate);
}

animate();




//renderer.render(scene,camera);
import './style.css'
import * as THREE from 'three'

//scene
const scene = new THREE.Scene();


// 3d object - mesh

// 1.geometry
const geometry = new THREE.BoxGeometry(1,1,1);

// 2.material
const material = new THREE.MeshBasicMaterial({ color : '0xff0000'});

// mesh
const cube = new THREE.Mesh(geometry,material);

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

renderer.render(scene,camera);
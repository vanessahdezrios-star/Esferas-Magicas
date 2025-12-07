import * as THREE from "../js/three.module.js";

export default function Chimenea({x,y,z}){

//--- CHIMENEA----

var box1 = new THREE.BoxGeometry(14, 12, 4);
var texLadrillo = new THREE.TextureLoader().load("./assets/ladrillo.jpg");
var matLadrillo = new THREE.MeshLambertMaterial({ map: texLadrillo });
var marco = new THREE.Mesh(box1, matLadrillo);
marco.position.set(0, 6, 0);

var box2 = new THREE.BoxGeometry(10, 8, 2);
var texfuego = new THREE.TextureLoader().load("./assets/fuego.jpg");
var matfuego = new THREE.MeshLambertMaterial({ map: texfuego });
var fuego= new THREE.Mesh(box2, matfuego);
fuego.position.set(0, 5, 1.5);

var box3 = new THREE.BoxGeometry(16, 1, 6);
var texpiedra = new THREE.TextureLoader().load("./assets/piedra.jpg");
var matPiedra = new THREE.MeshLambertMaterial({ map: texpiedra });
var base = new THREE.Mesh(box3, matPiedra);
base.position.set(0, 0.5, 1);

var box4 = new THREE.BoxGeometry(18, 1, 6);
var repisa = new THREE.Mesh(box4, matPiedra);
repisa.position.set(0, 12.5, 1);

var box5 = new THREE.BoxGeometry(14, 28, 4);
var pared = new THREE.Mesh(box5, matLadrillo);
pared.position.set(0, 18, 0);
var chimenea = new THREE.Group();
chimenea.add(marco, fuego, base, repisa,pared);
chimenea.position.set(x,y,z);

return chimenea;

}

import * as THREE from "../js/three.module.js";

export default function sillonDosPlazas({x,y,z}){

//--- SILLON----

// Asiento
var box1 = new THREE.BoxGeometry(7, 1.8, 3.5);
var texturetela = new THREE.TextureLoader().load("./assets/tela.jpg");
var matTela = new THREE.MeshLambertMaterial({ map: texturetela });
var asiento = new THREE.Mesh(box1, matTela);
asiento.position.set(0, 0.9, 0);

// Respaldo
var box2 = new THREE.BoxGeometry(7, 4.2, 1);
var respaldo = new THREE.Mesh(box2, matTela);
respaldo.position.set(0, 3.5, -1.3);

// Brazo izquierdo 
var box3 = new THREE.BoxGeometry(1, 4, 3.5);
var brazoIzq = new THREE.Mesh(box3, matTela);
brazoIzq.position.set(-4, 2, 0);

// Brazo derecho
var box4 = new THREE.BoxGeometry(1, 4, 3.5);
var brazoDer = new THREE.Mesh(box4, matTela);
brazoDer.position.set(4, 2, 0);

var sillon = new THREE.Group();
sillon.add(asiento, respaldo, brazoIzq, brazoDer);
sillon.position.set(x,y,z);
return sillon;

}

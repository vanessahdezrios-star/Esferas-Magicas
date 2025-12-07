import * as THREE from "../js/three.module.js";

export default function casaverde({x,y,z}){

//Cuerpo
var box1 = new THREE.BoxGeometry(18,25,18);
var matverde = new THREE.MeshLambertMaterial({ color: 0x2E8B57, side: THREE.DoubleSide });
var cuerpo = new THREE.Mesh(box1, matverde);
cuerpo.position.set(0,12,0);
//scene.add(cuerpo);

//Techo
var cone1 = new THREE.ConeGeometry(14,10,6);
var texturonieve = new THREE.TextureLoader().load("./assets/nieve.jpg");
var matnieve = new THREE.MeshLambertMaterial({ map: texturonieve });
var techo = new THREE.Mesh(cone1, matnieve);
techo.position.set(0,29.5,0);
techo.rotation.set(0,0.5,0);
//scene.add(techo);

//Puerta
var box2 = new THREE.BoxGeometry(4,10,1);
var texmad = new THREE.TextureLoader().load("./assets/mad.jpg");
var matmadera = new THREE.MeshLambertMaterial({ map: texmad });
var puerta = new THREE.Mesh(box2, matmadera);
puerta.position.set(0,5,9);
//scene.add(puerta);

//Ventanas
var box3 = new THREE.BoxGeometry(5,5,1);
var texven = new THREE.TextureLoader().load("./assets/ventana.jpg");
var matven = new THREE.MeshLambertMaterial({ map: texven });
var ventana1 = new THREE.Mesh(box3, matven);
ventana1.position.set(-6,15,8.7);
//scene.add(ventana1);

var ventana2 = new THREE.Mesh(box3, matven);
ventana2.position.set(6,15,8.7);
//scene.add(ventana2);

//Chimenea
var box4 = new THREE.BoxGeometry(3,8,3);
var chimenea = new THREE.Mesh(box4, matmadera);
chimenea.position.set(5,30,-4);
//scene.add(chimenea);

const casa = new THREE.Group();
casa.add(cuerpo, techo, puerta, ventana1, ventana2, chimenea);
casa.position.set(x,y,z);
return casa;
}

import * as THREE from "../js/three.module.js";

export default function Casa({x,y,z}){

//----CASA----

var box1 = new THREE.BoxGeometry(25,20,20);
var matmorado = new THREE.MeshLambertMaterial({ 
    color: 0x993366 ,side: THREE.DoubleSide });
var cuerpo = new THREE.Mesh(box1, matmorado);
cuerpo.position.set(0,10,0);
//scene.add(cuerpo);

//Techo
var cone1 = new THREE.ConeGeometry(20,10,4);
var mattecho = new THREE.MeshLambertMaterial({ 
    color: 0xB30000 ,side: THREE.DoubleSide });
var techo = new THREE.Mesh(cone1, mattecho);
techo.rotation.set(0,0.8,0);
techo.position.set(0,25,0);
//scene.add(techo);

//Puerta
var box2 = new THREE.BoxGeometry(8,10,1);
var texmad = new THREE.TextureLoader().load("./assets/mad.jpg");
var matmadera = new THREE.MeshLambertMaterial({ map: texmad });
var puerta = new THREE.Mesh(box2, matmadera);
puerta.position.set(0,5,10.5);
//scene.add(puerta);

//Ventanas
var box3 = new THREE.BoxGeometry(5,5,1);
var texven = new THREE.TextureLoader().load("./assets/ventana.jpg");
var matven = new THREE.MeshLambertMaterial({ map: texven });
var ventana1 = new THREE.Mesh(box3, matven);
ventana1.position.set(-8,10,10.5);
//scene.add(ventana1);

var ventana2 = new THREE.Mesh(box3, matven);
ventana2.position.set(8,10,10.5);
//scene.add(ventana2);

const casa = new THREE.Group();
casa.add(cuerpo,techo,puerta,ventana1,ventana2);
casa.position.set(x,y,z);
return casa;
}

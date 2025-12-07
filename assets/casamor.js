import * as THREE from "../js/three.module.js";

export default function casamorada({x,y,z}){

//----CASA----
var box1 = new THREE.BoxGeometry(18,25,18);
var matmorado = new THREE.MeshLambertMaterial({ 
    color: 0x800080 ,side: THREE.DoubleSide });
var cuerpo = new THREE.Mesh(box1, matmorado);
cuerpo.position.set(0,12, 0);
//scene.add(cuerpo);

//Techo
var cone1 = new THREE.ConeGeometry(16,12,5);
var texturenieve = new THREE.TextureLoader().load("./assets/nieve.jpg");
var matnieve = new THREE.MeshLambertMaterial({ map: texturenieve});
var techo = new THREE.Mesh(cone1, matnieve);
techo.position.set(0,30,0);
techo.rotation.set(0,0.6,0);
//scene.add(techo);

//Puerta
var box2 = new THREE.BoxGeometry(4,11,1);
var texmad= new THREE.TextureLoader().load("./assets/mad.jpg");
var matmadera= new THREE.MeshLambertMaterial({ map: texmad});
var puerta = new THREE.Mesh(box2, matmadera);
puerta.position.set(0,5,9.5);
//scene.add(puerta);

//Ventanas
var box3 = new THREE.BoxGeometry(5,5,1);
var texven= new THREE.TextureLoader().load("./assets/ventana.jpg");
var matven= new THREE.MeshLambertMaterial({ map: texven });
var ventana1 = new THREE.Mesh(box3, matven);
ventana1.position.set(-5,15,9.4);
//scene.add(ventana1);

var ventana2 = new THREE.Mesh(box3, matven);
ventana2.position.set(5,15,9.4);
//scene.add(ventana2);

var box4 = new THREE.BoxGeometry(4,4,1);
var ventana3 = new THREE.Mesh(box4, matven);
ventana3.position.set(9.5,15,0);
ventana3.rotation.y = 1.57;
//scene.add(ventana3);

//Chimenea
var box5 = new THREE.BoxGeometry(3,9,3);
var chimenea = new THREE.Mesh(box5, matmadera);
chimenea.position.set(-6,30,2);
//scene.add(chimenea);

const casamor = new THREE.Group();
    casamor.add(cuerpo,techo,puerta,ventana1,ventana2,ventana3,chimenea);
    casamor.position.set(x,y,z);
    return casamor;
}

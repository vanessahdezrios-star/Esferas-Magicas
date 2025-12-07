import * as THREE from "../js/three.module.js";

export default function arbol({x,y,z}){

//----CASA----
var box1 = new THREE.BoxGeometry(20,27,20);
var matrojo = new THREE.MeshLambertMaterial({ 
    color: 0xEB3713,side: THREE.DoubleSide
});
var cuerpo = new THREE.Mesh(box1, matrojo);
cuerpo.position.set(0,13, 0);
//scene.add(cuerpo);

//Techo
var cone1 = new THREE.ConeGeometry(15,10,4);
var texturenieve = new THREE.TextureLoader().load("./assets/nieve.jpg");
var matnieve = new THREE.MeshLambertMaterial({ map: texturenieve });
var techo = new THREE.Mesh(cone1, matnieve);
techo.position.set(0,31.4,0);
techo.rotation.set(0,0.8,0);
//scene.add(techo);

//Puerta
var box2 = new THREE.BoxGeometry(5,12,1);
var texmad= new THREE.TextureLoader().load("./assets/mad.jpg");
var matmadera= new THREE.MeshLambertMaterial({ map: texmad });
var puerta = new THREE.Mesh(box2, matmadera);
puerta.position.set(0,6,10);
//scene.add(puerta);

//Ventanas
var box3 = new THREE.BoxGeometry(6,6,1);
var texven= new THREE.TextureLoader().load("./assets/ventana.jpg");
var matven= new THREE.MeshLambertMaterial({ map: texven});
var ventana1 = new THREE.Mesh(box3, matven);
ventana1.position.set(-5,18,9.7);
//scene.add(ventana1);

var ventana2 = new THREE.Mesh(box3, matven);
ventana2.position.set(5,18,9.7);
//scene.add(ventana2);

//Chimenea
var box4 = new THREE.BoxGeometry(3,7,3);
var chimenea = new THREE.Mesh(box4, matmadera);
chimenea.position.set(7,32,2);
//scene.add(chimenea);

const casar = new THREE.Group();
    casar.add(cuerpo,techo,ventana1,ventana2,puerta,chimenea);
    casar.position.set(x,y,z);
    return casar;
}
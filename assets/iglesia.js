import * as THREE from "../js/three.module.js";

export default function iglesia({x,y,z}){

//----IGLESIA----
var box1 = new THREE.BoxGeometry(22,30,20);
var matpiedra = new THREE.MeshLambertMaterial({ 
    color: 0xD8C8A8 ,side: THREE.DoubleSide });
var cuerpo = new THREE.Mesh(box1, matpiedra);
cuerpo.position.set(0,15, 0);
//scene.add(cuerpo);

//Techo
var cone1 = new THREE.ConeGeometry(18,12,4);
var texturenieve = new THREE.TextureLoader().load("./assets/nieve.jpg");
var matnieve = new THREE.MeshLambertMaterial({ map: texturenieve});
var techo = new THREE.Mesh(cone1, matnieve);
techo.position.set(0,33,0);
techo.rotation.set(0,0.8,0);
//scene.add(techo);

//Puerta
var box2 = new THREE.BoxGeometry(9,13,1);
var texmad= new THREE.TextureLoader().load("./assets/mad.jpg");
var matmadera= new THREE.MeshLambertMaterial({ map: texmad});
var puerta = new THREE.Mesh(box2, matmadera);
puerta.position.set(0,6,10.5);
//scene.add(puerta);

//Ventanas
var cir1 = new THREE.CircleGeometry(6, 32);
var texvitral= new THREE.TextureLoader().load("./assets/vitral.jpg");
var matvitral= new THREE.MeshLambertMaterial({ map: texvitral});
var ventana1 = new THREE.Mesh(cir1, matvitral);
ventana1.position.set(0,20,10.1);
//scene.add(ventana1);

//Torre
var box4 = new THREE.BoxGeometry(5,9,5);
var torre = new THREE.Mesh(box4, matpiedra);
torre.position.set(0,37,0);
//scene.add(torre);

//Cruz vertical
var box5 = new THREE.BoxGeometry(1,6,1);
var matcruz = new THREE.MeshLambertMaterial({ 
    color: 0x8B4513 ,side: THREE.DoubleSide });
var cruz1 = new THREE.Mesh(box5, matcruz);
cruz1.position.set(0,44,0);
//scene.add(cruz1);

//Cruz horizontal
var box6 = new THREE.BoxGeometry(4,1,1);
var cruz2 = new THREE.Mesh(box6, matcruz);
cruz2.position.set(0,44,0);
//scene.add(cruz2);

const iglesia = new THREE.Group();
    iglesia.add(cuerpo,techo,puerta,ventana1,torre,cruz1,cruz2);
    iglesia.position.set(x,y,z);
    return iglesia;
}

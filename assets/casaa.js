import * as THREE from "../js/three.module.js";

export default function casaa({x,y,z}){

//----CASA----
var box1 = new THREE.BoxGeometry(22,22,18);
var matazul = new THREE.MeshLambertMaterial({ 
    color: 0x4B8BF4, side: THREE.DoubleSide
});
var cuerpo = new THREE.Mesh(box1, matazul);
cuerpo.position.set(0,11,0);
//scene.add(cuerpo);

//Techo
var cone1 = new THREE.ConeGeometry(17,12,4);
var texturtecho = new THREE.TextureLoader().load("./assets/nieve.jpg");
var mattecho = new THREE.MeshLambertMaterial({ map: texturtecho });
var techo = new THREE.Mesh(cone1, mattecho);
techo.position.set(0,28,0);
techo.rotation.set(0,0.8,0);
//scene.add(techo);

//Puerta
var box2 = new THREE.BoxGeometry(6,10,1);
var texpuerta = new THREE.TextureLoader().load("./assets/mad.jpg");
var matpuerta = new THREE.MeshLambertMaterial({ map: texpuerta });
var puerta = new THREE.Mesh(box2, matpuerta);
puerta.position.set(4,5,9.5);
//scene.add(puerta);

//Ventanas
var box3 = new THREE.BoxGeometry(8,6,1);
var texventana = new THREE.TextureLoader().load("./assets/ventana.jpg");
var matventana = new THREE.MeshLambertMaterial({ map: texventana });
var ventana1 = new THREE.Mesh(box3, matventana);
ventana1.position.set(-4,15,9.4);
//scene.add(ventana1);


const casaa = new THREE.Group();
    casaa.add(cuerpo,techo,puerta,ventana1);
    casaa.position.set(x,y,z);
    return casaa;
}

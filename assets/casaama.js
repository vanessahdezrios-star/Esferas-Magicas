import * as THREE from "../js/three.module.js";

export default function casamarilla({x,y,z}){

//----CASA----
var box1 = new THREE.BoxGeometry(24,20,18);
var matamarillo = new THREE.MeshLambertMaterial({ 
    color: 0xFFF176, side: THREE.DoubleSide
});
var cuerpo = new THREE.Mesh(box1, matamarillo);
cuerpo.position.set(0,10,0);
//scene.add(cuerpo);

//Techo
var cone1 = new THREE.ConeGeometry(20,9,4);
var texturtecho = new THREE.TextureLoader().load("./assets/nieve.jpg");
var mattecho = new THREE.MeshLambertMaterial({ map: texturtecho });
var techo = new THREE.Mesh(cone1, mattecho);
techo.position.set(0,24,0);
techo.rotation.set(0,0.8,0);
//scene.add(techo);

//Puerta
var box2 = new THREE.BoxGeometry(7,11,1);
var texpuerta = new THREE.TextureLoader().load("./assets/mad.jpg");
var matpuerta = new THREE.MeshLambertMaterial({ map: texpuerta });
var puerta = new THREE.Mesh(box2, matpuerta);
puerta.position.set(0,5.5,9.5);
//scene.add(puerta);

//Ventanas
var box3 = new THREE.BoxGeometry(6,6,1);
var texventana = new THREE.TextureLoader().load("./assets/ventana.jpg");
var matventana = new THREE.MeshLambertMaterial({ map: texventana });

var ventana1 = new THREE.Mesh(box3, matventana);
ventana1.position.set(-6,15,9.4);
//scene.add(ventana1);

var ventana2 = new THREE.Mesh(box3, matventana);
ventana2.position.set(6,15,9.4);
//scene.add(ventana2);

var ventana3 = new THREE.Mesh(box3, matventana);
ventana3.rotation.y = 1.57;
ventana3.position.set(-12,15,0);
//scene.add(ventana3);

var ventana4 = new THREE.Mesh(box3, matventana);
ventana4.rotation.y = 1.57;
ventana4.position.set(12,15,0);
//scene.add(ventana4);

//Chimenea
var box4 = new THREE.BoxGeometry(3.5,7,3.5);
var chimenea = new THREE.Mesh(box4, matpuerta);
chimenea.position.set(5,28,-4);
//scene.add(chimenea);

const casamarilla = new THREE.Group();
    casamarilla.add(cuerpo,techo,puerta,ventana1,ventana2,ventana3,ventana4,chimenea);
    casamarilla.position.set(x,y,z);
    return casamarilla;
}

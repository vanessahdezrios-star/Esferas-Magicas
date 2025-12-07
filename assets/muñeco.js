import * as THREE from "../js/three.module.js";

export default function muñeco({x,y,z}){

//----MUÑECO DE NIEVE----

//BOLA1
var sph1 = new THREE.SphereGeometry(6, 32, 32);
var matblanco = new THREE.MeshLambertMaterial({ 
    color: 0xFFFFFF ,side: THREE.DoubleSide });
var bola1 = new THREE.Mesh(sph1, matblanco);
bola1.position.set(0, 6, 0);
//scene.add(bola1);

//BOLA2
var sph2 = new THREE.SphereGeometry(4, 32, 32);
var bola2 = new THREE.Mesh(sph2, matblanco);
bola2.position.set(0, 14, 0);
//scene.add(bola2);

//CABEZA
var sph3 = new THREE.SphereGeometry(3, 32, 32);
var cabeza = new THREE.Mesh(sph3, matblanco);
cabeza.position.set(0, 20, 0);
//scene.add(cabeza);

//SOMBRERO
var cyl1 = new THREE.CylinderGeometry(2.5, 2.5, 4, 32);
var matnegro = new THREE.MeshLambertMaterial({ 
    color: 0x1C1C1C ,side: THREE.DoubleSide });
var sombrero = new THREE.Mesh(cyl1, matnegro);
sombrero.position.set(0, 25, 0);
//scene.add(sombrero);

var cyl2 = new THREE.CylinderGeometry(3.5, 3.5, 0.5, 32);
var base = new THREE.Mesh(cyl2, matnegro);
base.position.set(0, 23, 0);
//scene.add(base);

//NARIZ
var cone1 = new THREE.ConeGeometry(0.8, 3, 16);
var matnaranja = new THREE.MeshLambertMaterial({ 
    color: 0xFF6600 ,side: THREE.DoubleSide });
var nariz = new THREE.Mesh(cone1, matnaranja);
nariz.rotation.x = 1.57;
nariz.position.set(0, 20, 2.5);
//scene.add(nariz);

//OJOS
var sph4 = new THREE.SphereGeometry(0.4, 16, 16);
var ojo1 = new THREE.Mesh(sph4, matnegro);
ojo1.position.set(-0.8, 21, 2.4);
//scene.add(ojo1);

var ojo2 = new THREE.Mesh(sph4, matnegro);
ojo2.position.set(0.8, 21, 2.4);
//scene.add(ojo2);

const muñeco = new THREE.Group();
muñeco.add(bola1,bola2,cabeza,sombrero,base,nariz,ojo1,ojo2);
muñeco.position.set(x,y,z);
    return muñeco;
}
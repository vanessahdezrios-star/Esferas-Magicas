import * as THREE from "../js/three.module.js";

export default function faro({x,y,z}){

//----FARO----
var cyl1 = new THREE.CylinderGeometry(0.8, 0.8, 25, 16);
var matnegro = new THREE.MeshLambertMaterial({ 
    color: 0x1C1C1C,side: THREE.DoubleSide });
var poste = new THREE.Mesh(cyl1, matnegro);
poste.position.set(-40, 13, -15);
//scene.add(poste);

var box1 = new THREE.BoxGeometry(4, 4, 4);
var matrojo = new THREE.MeshLambertMaterial({ 
    color: 0xB30000 ,side: THREE.DoubleSide });
var base = new THREE.Mesh(box1, matrojo);
base.position.set(-40, 1.9, -15);
//scene.add(base);

var box2 = new THREE.BoxGeometry(5, 5, 5);
var matama = new THREE.MeshLambertMaterial({ 
    color: 0xF5F140,side: THREE.DoubleSide });
var cabeza = new THREE.Mesh(box2, matama);
cabeza.position.set(-40, 25, -15);
//scene.add(cabeza);

var cone1 = new THREE.ConeGeometry(4, 3, 16);
var texturenieve = new THREE.TextureLoader().load("./assets/nieve.jpg");
var matnieve = new THREE.MeshLambertMaterial({ map: texturenieve });
var techo = new THREE.Mesh(cone1, matnieve);
techo.position.set(-40, 29, -15);
//scene.add(techo);


const faro = new THREE.Group();
    faro.add(poste,base,cabeza,techo);
    faro.position.set(x,y,z);
    return faro;
}

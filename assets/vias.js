import * as THREE from "../js/three.module.js";

export default function Tren({x, y, z}){

//RIELES
var tor1 = new THREE.TorusGeometry(68,1,16 ,100);
var textmadera = new THREE.TextureLoader().load("./assets/mad.jpg");
var matmadera = new THREE.MeshLambertMaterial({ map: textmadera });
var riel1 = new THREE.Mesh(tor1, matmadera);
riel1.rotation.x = 1.57;
riel1.position.set(0, 0, 0);
//scene.add(riel1);

var tor2 = new THREE.TorusGeometry(58,1,16 ,100);
var riel2 = new THREE.Mesh(tor2, matmadera);
riel2.rotation.x = 1.57;
riel2.position.set(0, 0, 0);
//scene.add(riel2);

//RIELES
var box1 = new THREE.BoxGeometry(3, 0.5, 10);
var via1 = new THREE.Mesh(box1, matmadera);
via1.position.set(0, 0, 63);
//scene.add(via1);

var via2 = new THREE.Mesh(box1, matmadera);
via2.position.set(63, 0, 0);
via2.rotation.y = 1.57;
//scene.add(via2);

var via3 = new THREE.Mesh(box1, matmadera);
via3.position.set(-63, 0, 0);
via3.rotation.y = 1.57;
//scene.add(via3);

var via4 = new THREE.Mesh(box1, matmadera);
via4.position.set(0, 0, -63);
//scene.add(via4);

var via5 = new THREE.Mesh(box1, matmadera);
via5.position.set(17, 0, 61);
via5.rotation.y = 0.3;
//scene.add(via5);

var via6 = new THREE.Mesh(box1, matmadera);
via6.position.set(-17, 0, 61);
via6.rotation.y = -0.3;
//scene.add(via6);

var via7 = new THREE.Mesh(box1, matmadera);
via7.position.set(44, 0, 44);
via7.rotation.y = 0.785;
//scene.add(via7);

var via8 = new THREE.Mesh(box1, matmadera);
via8.position.set(-44, 0, 44);
via8.rotation.y = -0.785;
//scene.add(via8);

var via9 = new THREE.Mesh(box1, matmadera);
via9.position.set(44, 0, -44);
via9.rotation.y = -0.785;
//scene.add(via9);

var via10 = new THREE.Mesh(box1, matmadera);
via10.position.set(-44, 0, -44);
via10.rotation.y = 0.785;
//scene.add(via10);

var via11 = new THREE.Mesh(box1, matmadera);
via11.position.set(30, 0, 55);
via11.rotation.y = 0.5;
//scene.add(via11);

var via12 = new THREE.Mesh(box1, matmadera);
via12.position.set(59, 0, 22);
via12.rotation.y = -1.8;
//scene.add(via12);

var via13 = new THREE.Mesh(box1, matmadera);
via13.position.set(-30, 0, 55);
via13.rotation.y = -0.5;
//scene.add(via13);

var via14 = new THREE.Mesh(box1, matmadera);
via14.position.set(-59, 0, 22);
via14.rotation.y = 1.8;
//scene.add(via14);

var via15 = new THREE.Mesh(box1, matmadera);
via15.position.set(60, 0, -18);
via15.rotation.y = -1.5;
//scene.add(via15);

var via16 = new THREE.Mesh(box1, matmadera);
via16.position.set(-60, 0, -18);
via16.rotation.y = 1.5;
//scene.add(via16);

var via17 = new THREE.Mesh(box1, matmadera);
via17.position.set(25, 0, -58);
via17.rotation.y = -0.7;
//scene.add(via17);

var via18 = new THREE.Mesh(box1, matmadera);
via18.position.set(-25, 0, -58);
via18.rotation.y = 0.7;
//scene.add(via18);

const tren= new THREE.Group();
tren.add(riel1,riel2,via1,via2,via3,via4,via5,via6,via7,via8,via9,via10,via11,via12,via13,via14,via15,via16,via17,via18);
tren.position.set(x, y, z);
return tren;
}

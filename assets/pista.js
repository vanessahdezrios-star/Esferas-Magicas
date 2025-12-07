import * as THREE from "../js/three.module.js";

export default function pista({x,y,z}){

//----PISTA---- 
var box1 = new THREE.BoxGeometry(95, 2, 55);
var texthielo = new THREE.TextureLoader().load("./assets/ice.jpg");
var mathielo = new THREE.MeshLambertMaterial({ map: texthielo });
var piso = new THREE.Mesh(box1, mathielo);
piso.position.set(0,1,0);
//scene.add(piso);

//BARANDALES
var box2 = new THREE.BoxGeometry(95, 6, 3);
var matbar = new THREE.MeshLambertMaterial({ 
    color: 0xffffff ,side: THREE.DoubleSide });
var bar1 = new THREE.Mesh(box2, matbar);
bar1.position.set(0,3,29);
//scene.add(bar1);

var box3 = new THREE.BoxGeometry(95, 6, 3);
var bar2 = new THREE.Mesh(box3, matbar);
bar2.position.set(0,3,-29);
//scene.add(bar2);

var box4 = new THREE.BoxGeometry(3, 6, 55);
var bar3 = new THREE.Mesh(box4, matbar);
bar3.position.set(48,3,0);
//scene.add(bar3);


var box5 = new THREE.BoxGeometry(3, 6, 55);
var bar4 = new THREE.Mesh(box5, matbar);
bar4.position.set(-48,3,0);
//scene.add(bar4);

const pista = new THREE.Group();
pista.add(piso,bar1,bar2,bar3,bar4);
pista.position.set(x,y,z);
return pista;
}

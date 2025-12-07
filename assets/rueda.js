import * as THREE from "../js/three.module.js";

export default function Rueda({x,y,z}){

//BASE
var box1 = new THREE.BoxGeometry(50, 8, 25);
var textrojo = new THREE.TextureLoader().load("./assets/metrojo.jpg");
var matrojo = new THREE.MeshLambertMaterial({ map: textrojo });
var base = new THREE.Mesh(box1, matrojo);
base.position.set(0, 1, 0);
//scene.add(base);

//SOPORTES
var box2 = new THREE.BoxGeometry(2, 38, 2);
var matama = new THREE.MeshLambertMaterial({ 
    color: 0xD6D900 ,side: THREE.DoubleSide });

var soporte1 = new THREE.Mesh(box2, matama);
soporte1.position.set(-7, 14, 5);
soporte1.rotation.z = -0.5;
//scene.add(soporte1);

var soporte2 = new THREE.Mesh(box2, matama);
soporte2.position.set(7, 14, 5);
soporte2.rotation.z = 0.5;
//scene.add(soporte2);

var soporte3 = new THREE.Mesh(box2, matama);
soporte3.position.set(-7, 14, -6);
soporte3.rotation.z = -0.5;
//scene.add(soporte3);

var soporte4 = new THREE.Mesh(box2, matama);
soporte4.position.set(7, 14, -6);
soporte4.rotation.z = 0.5;
//scene.add(soporte4);

//RUEDA GRANDE
var torus1 = new THREE.TorusGeometry(15,2,16 ,100);
var ruedagran = new THREE.Mesh(torus1, matrojo);
ruedagran.position.set(0, 29,2);
//scene.add(ruedagran);

var ruedagran1 = new THREE.Mesh(torus1, matrojo);
ruedagran1.position.set(0, 29,-3);
//scene.add(ruedagran1);

//RUEDA CHICA
var cir2= new THREE.CircleGeometry(4,64);
var ruedach = new THREE.Mesh(cir2, matama);
ruedach.position.set(0, 27.9, 6);
//scene.add(ruedach);

var cir3= new THREE.CircleGeometry(4,64);
var ruedach2 = new THREE.Mesh(cir3, matama);
ruedach2.position.set(0, 27.9, -6);
//scene.add(ruedach2);

//CABINA 1
var box3 = new THREE.BoxGeometry(5,5,5);
var texmad = new THREE.TextureLoader().load("./assets/mad.jpg");
var matmad = new THREE.MeshLambertMaterial({ map: texmad});
var cab1 = new THREE.Mesh(box3, matmad);
cab1.position.set(19.5, 29, 0);
//scene.add(cab1);

//CABINA 2
var cab2 = new THREE.Mesh(box3, matmad);
cab2.position.set(-19.5, 29, 0);
//scene.add(cab2);

//CABINA 3
var cab3 = new THREE.Mesh(box3,matmad);
cab3.position.set(15, 17, 0);
//scene.add(cab3);

//CABINA 4
var cab4 = new THREE.Mesh(box3, matmad);
cab4.position.set(-15, 17, 0);
//scene.add(cab4);

//CABINA 5
var cab5 = new THREE.Mesh(box3, matmad);
cab5.position.set(-12, 44, 0);
//scene.add(cab5);

//CABINA 6
var cab6 = new THREE.Mesh(box3,matmad);
cab6.position.set(12, 44, 0);
//scene.add(cab6);

const ruedafor = new THREE.Group();
ruedafor.add(base,soporte1,soporte2,soporte3,soporte4,ruedagran,ruedagran1,ruedach,ruedach2,cab1,cab2,cab3,cab4,cab5,cab6);
ruedafor.position.set(x,y,z);
return ruedafor;
}


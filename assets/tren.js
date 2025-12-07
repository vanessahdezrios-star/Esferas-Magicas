import * as THREE from "../js/three.module.js";

export default function tren({x, y, z}){

//----TREN----

//--VAGON 1 PRINCIPAL

//CUERPO 
var cyl1 = new THREE.CylinderGeometry(3, 3, 16, 32); 
var texmet = new THREE.TextureLoader().load("./assets/metrojo.jpg"); 
var matmet = new THREE.MeshLambertMaterial({ map: texmet  });
var cuerpo = new THREE.Mesh(cyl1, matmet);
cuerpo.rotation.z = 1.57; 
cuerpo.position.set(0,5, 0);
//scene.add(cuerpo);

//CABINA 
var box1 = new THREE.BoxGeometry(6,8,6); 
var cabina = new THREE.Mesh(box1, matmet);
cabina.position.set(-8, 5.5, 0);
//scene.add(cabina);

//CHIMENEA
var cyl2 = new THREE.CylinderGeometry(0.8, 0.8, 2.5, 16); //más grande
var matgris = new THREE.MeshLambertMaterial({ 
    color: 0x333333, side: THREE.DoubleSide });
var chimenea = new THREE.Mesh(cyl2, matgris);
chimenea.position.set(7, 8, 0);
//scene.add(chimenea);

//RUEDAS
var cyl1 = new THREE.CylinderGeometry(2,2, 0.6, 16); 
var texllanta= new THREE.TextureLoader().load("./assets/llanta.png"); 
var matllanta = new THREE.MeshLambertMaterial({ map: texllanta});
var rueda1 = new THREE.Mesh(cyl1, matllanta);
rueda1.rotation.x = 1.57; 
rueda1.position.set(-4, 2, 3); 
//scene.add(rueda1);

var rueda2 = new THREE.Mesh(cyl1, matllanta);
rueda2.rotation.x = 1.57; 
rueda2.position.set(-4, 2, -3);
//scene.add(rueda2);

var rueda3 = new THREE.Mesh(cyl1, matllanta);
rueda3.rotation.x = 1.57; 
rueda3.position.set(4, 2, 3);
//scene.add(rueda3);

var rueda4 = new THREE.Mesh(cyl1, matllanta);
rueda4.rotation.x = 1.57; 
rueda4.position.set(4, 2, -3);
//scene.add(rueda4);

//--VAGÓN 2 


//CUERPO
var box2 = new THREE.BoxGeometry(12,6,6); 
var cuerpo2 = new THREE.Mesh(box2, matmet);
cuerpo2.position.set(-18,5,-2); 
cuerpo2.rotation.y = -0.3; 

//VENTANAS
var box3 = new THREE.BoxGeometry(8,3,0.1);
var texvidrio = new THREE.TextureLoader().load("./assets/vidrio.jpg");
var matvidrio = new THREE.MeshLambertMaterial({ map: texvidrio });

var ventana1 = new THREE.Mesh(box3, matvidrio);
// ventana izquierda
ventana1.position.set(-19,6.2,1); 
ventana1.rotation.y = -0.3; 

var ventana2 = new THREE.Mesh(box3, matvidrio);
// ventana derecha
ventana2.position.set(-17,6.2,-5); 
ventana2.rotation.y = -0.3; 

//Ruedas
var rueda5 = new THREE.Mesh(cyl1, matllanta);
rueda5.rotation.x = 1.57; 
rueda5.rotation.y = 0;      
rueda5.position.set(-22,2,0.5); 
//scene.add(rueda5);

var rueda6 = new THREE.Mesh(cyl1, matllanta);
rueda6.rotation.x = 1.57; 
rueda6.rotation.y = 0.8;
rueda6.position.set(-22,2,-6.7);
//scene.add(rueda6);

var rueda7 = new THREE.Mesh(cyl1, matllanta);
rueda7.rotation.x = 1.57; 
rueda7.rotation.y = 0.8;
rueda7.position.set(-14,2,2.7);
//scene.add(rueda7);

var rueda8 = new THREE.Mesh(cyl1, matllanta);
rueda8.rotation.x = 1.57; 
rueda8.rotation.y = -0.3;
rueda8.position.set(-14,2,-4.5);
//scene.add(rueda8);

//-- VAGÓN 3 

// CUERPO 
var box4 = new THREE.BoxGeometry(10,5,6); 
var cuerpo3 = new THREE.Mesh(box4, matmet);
cuerpo3.position.set(-29,5,-8);  
cuerpo3.rotation.y =15;
//scene.add(cuerpo3);

//CARBON
var sph1 = new THREE.SphereGeometry(3,16,16);
var matnegro = new THREE.MeshLambertMaterial({ 
    color: 0x333333, side: THREE.DoubleSide });
var carbon= new THREE.Mesh(sph1, matnegro);
carbon.scale.set(1.2,0.7,0.7);
carbon.position.set(-29.8,7,-9);
carbon.rotation.y = 15;
//scene.add(carbon);

// RUEDAS
var rueda9 = new THREE.Mesh(cyl1, matllanta);
rueda9.rotation.x =1.5;
rueda9.rotation.y =1.5;
rueda9.position.set(-35, 2, -7);    
//scene.add(rueda9);

var rueda10 = new THREE.Mesh(cyl1, matllanta);
rueda10.rotation.x =1.7;
rueda10.rotation.y =1.57;
rueda10.position.set(-31, 2, -14);
//scene.add(rueda10);



const tren = new THREE.Group();
tren.add(rueda1, rueda2, rueda3,rueda4,rueda5,rueda6,rueda7,rueda8,rueda9,rueda10,cuerpo,cuerpo2,cuerpo3,cabina,chimenea,ventana1,ventana2,carbon);
tren.position.set(x, y, z); 

return tren;
}

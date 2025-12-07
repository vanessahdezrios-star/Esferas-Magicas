import * as THREE from "../js/three.module.js";

export default function arbol({x,y,z}){
    
    ///----ARBOL DE NAVIDAD----

//TALLO
var cyl1 = new THREE.CylinderGeometry(2.5, 2.5, 8, 32);
var texturewood= new THREE.TextureLoader().load("./assets/wood.jpeg");
var matwood = new THREE.MeshLambertMaterial({ map: texturewood});
var tallo = new THREE.Mesh(cyl1, matwood);
tallo.position.set(0, 4, -7);
//scene.add(tallo);

//BASE
var cono1 = new THREE.ConeGeometry(12, 8, 32);
var texturearbol= new THREE.TextureLoader().load("./assets/arbol.jpg");
var matarbol = new THREE.MeshLambertMaterial({ map: texturearbol });
var arbol1 = new THREE.Mesh(cono1, matarbol);
arbol1.position.set(0, 9, -7);
//scene.add(arbol1);

//MEDIO 1
var cono2 = new THREE.ConeGeometry(10, 7, 32);
var arbol2 = new THREE.Mesh(cono2, matarbol);
arbol2.position.set(0, 13, -7);
//scene.add(arbol2);

//MEDIO 2
var cono3 = new THREE.ConeGeometry(8, 6, 32);
var arbol3 = new THREE.Mesh(cono3, matarbol);
arbol3.position.set(0, 16, -7);
//scene.add(arbol3);

//PUNTA
var cono4 = new THREE.ConeGeometry(6, 5.5, 32);
var arbol4 = new THREE.Mesh(cono4, matarbol);
arbol4.position.set(0, 19, -7);
//scene.add(arbol4);

//ESTRELLA
var cone1= new THREE.ConeGeometry(1.2, 2, 5);
var matama= new THREE.MeshStandardMaterial({ 
    color: 0xffd700,side:THREE.DoubleSide
});
var estrella = new THREE.Mesh(cone1, matama);
estrella.position.set(0, 22, -7);
estrella.rotation.y = 0;
//scene.add(estrella);

//ESFERAS
var sph1 = new THREE.SphereGeometry(1, 16, 16);
var matrojo = new THREE.MeshStandardMaterial({ 
    color: 0xff0000, side: THREE.DoubleSide });
var esfera1 = new THREE.Mesh(sph1, matrojo);
esfera1.position.set(9, 8.5, -7);
//scene.add(esfera1);

var sph2 = new THREE.SphereGeometry(0.9, 16, 16);
var matazul= new THREE.MeshStandardMaterial({ 
    color: 0x0000ff, side: THREE.DoubleSide });
var esfera2 = new THREE.Mesh(sph2, matazul);
esfera2.position.set(-5, 12.1, -1);
//scene.add(esfera2);

var sph3 = new THREE.SphereGeometry(0.8, 16, 16);
var matdorado = new THREE.MeshStandardMaterial({ 
    color: 0xffd700, side: THREE.DoubleSide });
var esfera3 = new THREE.Mesh(sph3, matdorado);
esfera3.position.set(4, 12.2, 0);
//scene.add(esfera3);

var sph4 = new THREE.SphereGeometry(0.5,16,16);
var esfera4 = new THREE.Mesh(sph4, matrojo);
esfera4.position.set(0, 15.8,-1.1);
//scene.add(esfera4);

var sph5 = new THREE.SphereGeometry(0.5, 16, 16);
var esfera5 = new THREE.Mesh(sph5, matazul);
esfera5.position.set(5.5, 15.8, -6);
//scene.add(esfera5);

var sph6 = new THREE.SphereGeometry(0.7, 16, 16);
var esfera6 = new THREE.Mesh(sph6, matdorado);
esfera6.position.set(0,8.9,2.5);
//scene.add(esfera6);

var sph7 = new THREE.SphereGeometry(0.9, 16, 16);
var esfera7 = new THREE.Mesh(sph7, matrojo);
esfera7.position.set(-9,8.7, -7);
//scene.add(esfera7);

var sph8 = new THREE.SphereGeometry(0.6, 16, 16);
var esfera8 = new THREE.Mesh(sph8, matazul);
esfera8.position.set(-2, 20, -7);
//scene.add(esfera8);

var sph9 = new THREE.SphereGeometry(0.6, 16, 16);
var esfera9 = new THREE.Mesh(sph9, matdorado);
esfera9.position.set(3, 19, -6);
//scene.add(esfera9);

var sph10 = new THREE.SphereGeometry(0.8, 16, 16);
var esfera10 = new THREE.Mesh(sph10, matrojo);
esfera10.position.set(7, 11, -11);
//scene.add(esfera10);

var sph11 = new THREE.SphereGeometry(0.7, 16, 16);
var esfera11 = new THREE.Mesh(sph11, matazul);
esfera11.position.set(-7, 12.3, -10);
//scene.add(esfera11);

var sph12 = new THREE.SphereGeometry(0.6, 16, 16);
var esfera12 = new THREE.Mesh(sph12, matdorado);
esfera12.position.set(6,6.7,2.5);
//scene.add(esfera12);

var sph13 = new THREE.SphereGeometry(0.7, 16, 16);
var esfera13 = new THREE.Mesh(sph13, matrojo);
esfera13.position.set(-6, 15,-7);
//scene.add(esfera13);

var sph14 = new THREE.SphereGeometry(0.5, 16, 16);
var esfera14 = new THREE.Mesh(sph14, matazul);
esfera14.position.set(3, 15.8, -12);
//scene.add(esfera14);

var sph15 = new THREE.SphereGeometry(0.6, 16, 16);
var esfera15 = new THREE.Mesh(sph15, matdorado);
esfera15.position.set(-2, 17, -12);
//scene.add(esfera15);

var sph16 = new THREE.SphereGeometry(0.8, 16, 16);
var esfera16 = new THREE.Mesh(sph16, matrojo);
esfera16.position.set(0, 12.3, -15);
//scene.add(esfera16);

var sph17 = new THREE.SphereGeometry(0.7, 16, 16);
var esfera17 = new THREE.Mesh(sph17, matazul);
esfera17.position.set(-5, 7, -15);
//scene.add(esfera17);

var sph18 = new THREE.SphereGeometry(0.6, 16, 16);
var esfera18 = new THREE.Mesh(sph18, matdorado);
esfera18.position.set(2, 6.5, -17);
//scene.add(esfera18);

var sph19 = new THREE.SphereGeometry(0.9, 16, 16);
var esfera19 = new THREE.Mesh(sph19, matrojo);
esfera19.position.set(-5, 6,2);
//scene.add(esfera19);

var sph20 = new THREE.SphereGeometry(0.5, 16, 16);
var esfera20 = new THREE.Mesh(sph20, matazul);
esfera20.position.set(9, 7, -11);
//scene.add(esfera20);

//ESPIRALES

var torus1 = new THREE.TorusGeometry(9, 0.2, 16, 100);
var tor1 = new THREE.Mesh(torus1, matdorado);
tor1.position.set(0, 7, -7);
tor1.rotation.x = 1.57;
//scene.add(tor1);

var torus2 = new THREE.TorusGeometry(7, 0.2, 16, 100);
var tor2 = new THREE.Mesh(torus2, matdorado);
tor2.position.set(0, 12, -7);
tor2.rotation.x = 1.57;
//scene.add(tor2);

var torus3 = new THREE.TorusGeometry(6, 0.2, 16, 100);
var tor3 = new THREE.Mesh(torus3, matdorado);
tor3.position.set(0, 14.8, -7);
tor3.rotation.x = 1.57;
//scene.add(tor3);

var torus4 = new THREE.TorusGeometry(3.5, 0.2, 16, 100);
var tor4 = new THREE.Mesh(torus4, matdorado);
tor4.position.set(0, 18.5, -7);
tor4.rotation.x = 1.57;
//scene.add(tor4);

//TAPETE
var cir1 = new THREE.CircleGeometry(15, 32);
var texturetapete= new THREE.TextureLoader().load("./assets/tapete.jpg");
var mattapete = new THREE.MeshLambertMaterial({ map: texturetapete });
var tapete = new THREE.Mesh(cir1, mattapete);
tapete.position.set(0, 0.3, -7); 
tapete.rotation.x = -1.57; 
//scene.add(tapete);

//REGALOS
var box1 = new THREE.BoxGeometry(3, 3, 3);
var texregalo1= new THREE.TextureLoader().load("./assets/reg1.jpg");
var matregalo1= new THREE.MeshLambertMaterial({ map: texregalo1 });
var regalo1 = new THREE.Mesh(box1, matregalo1);
regalo1.position.set(4, 1.8, -4); 
//scene.add(regalo1);

var box2 = new THREE.BoxGeometry(5, 3, 3);
var texregalo2= new THREE.TextureLoader().load("./assets/reg2.png");
var matregalo2 = new THREE.MeshLambertMaterial({ map: texregalo2 });
var regalo2 = new THREE.Mesh(box2, matregalo2);
regalo2.position.set(-7, 1.8, -9); 
//scene.add(regalo2);

var box3 = new THREE.BoxGeometry(2, 2, 2);
var texregalo3= new THREE.TextureLoader().load("./assets/reg3.jpg");
var matregalo3 = new THREE.MeshLambertMaterial({ map: texregalo3 });
var regalo3 = new THREE.Mesh(box3, matregalo3);
regalo3.position.set(1, 1.3,-2); 
//scene.add(regalo3);

var box4 = new THREE.BoxGeometry(2, 3.5, 2);
var texregalo4= new THREE.TextureLoader().load("./assets/reg4.jpg");
var matregalo4 = new THREE.MeshLambertMaterial({ map: texregalo4 });
var regalo4 = new THREE.Mesh(box4, matregalo4);
regalo4.position.set(-3, 2.1,-3.6); 
//scene.add(regalo4);

var box5 = new THREE.BoxGeometry(1.5,2,5);
var texregalo5= new THREE.TextureLoader().load("./assets/reg5.jpg");
var matregalo5 = new THREE.MeshLambertMaterial({ map: texregalo5 });
var regalo5 = new THREE.Mesh(box5, matregalo5);
regalo5.position.set(7, 1,-9); 
//scene.add(regalo5);

var box6 = new THREE.BoxGeometry(2, 2, 2);
var regalo6 = new THREE.Mesh(box6, matregalo1);
regalo6.position.set(-6, 1, -3);
//scene.add(regalo6);

var box7 = new THREE.BoxGeometry(2.5, 2.5, 2.5);
var regalo7 = new THREE.Mesh(box7, matregalo2);
regalo7.position.set(8, 1.25, -4);
//scene.add(regalo7);

var box8 = new THREE.BoxGeometry(1.8, 2, 1.8);
var regalo8 = new THREE.Mesh(box8, matregalo3);
regalo8.position.set(5, 1, -8);
//scene.add(regalo8);

var box9 = new THREE.BoxGeometry(2, 2, 2);
var regalo9 = new THREE.Mesh(box9, matregalo4);
regalo9.position.set(-4, 1, -13);
//scene.add(regalo9);

var box10 = new THREE.BoxGeometry(3, 2, 2.5);
var regalo10 = new THREE.Mesh(box10, matregalo5);
regalo10.position.set(-2, 1, 1);
//scene.add(regalo10);

var box11 = new THREE.BoxGeometry(2.2, 2.2, 2.2);
var regalo11 = new THREE.Mesh(box11, matregalo1);
regalo11.position.set(1, 1.1, -14);
//scene.add(regalo11);

var box12 = new THREE.BoxGeometry(1.5, 1.5, 1.5);
var regalo12 = new THREE.Mesh(box12, matregalo2);
regalo12.position.set(2, 0.75, 0);
//scene.add(regalo12);

var box13 = new THREE.BoxGeometry(2, 3, 2);
var regalo13 = new THREE.Mesh(box13, matregalo3);
regalo13.position.set(-8, 1.5, -14);
//scene.add(regalo13);

var box14 = new THREE.BoxGeometry(2.5, 2.5, 2.5);
var regalo14 = new THREE.Mesh(box14, matregalo4);
regalo14.position.set(-9, 1.25, -5);
//scene.add(regalo14);

var box15 = new THREE.BoxGeometry(2, 2, 2);
var regalo15 = new THREE.Mesh(box15, matregalo5);
regalo15.position.set(5, 1, 2);
//scene.add(regalo15);

var box16 = new THREE.BoxGeometry(1.8, 2, 2);
var regalo16 = new THREE.Mesh(box16, matregalo1);
regalo16.position.set(-2, 1, -17);
//scene.add(regalo16);

var box17 = new THREE.BoxGeometry(2, 2, 2);
var regalo17 = new THREE.Mesh(box17, matregalo2);
regalo17.position.set(4, 1, -12);
//scene.add(regalo17);

var box18 = new THREE.BoxGeometry(2, 2, 2);
var regalo18 = new THREE.Mesh(box18, matregalo3);
regalo18.position.set(-10, 1, -1);
//scene.add(regalo18);

var box19 = new THREE.BoxGeometry(2, 2, 2);
var regalo19 = new THREE.Mesh(box19, matregalo4);
regalo19.position.set(10, 1, -12);
//scene.add(regalo19);

var box20 = new THREE.BoxGeometry(2, 2, 2);
var regalo20 = new THREE.Mesh(box20, matregalo5);
regalo20.position.set(6, 1, -15);
//scene.add(regalo20);

const arbol = new THREE.Group();
    arbol.add(tallo, arbol1, arbol2, arbol3, arbol4, estrella,esfera1, esfera2, esfera3, esfera4, esfera5, esfera6, esfera7, esfera8, esfera9, 
    esfera10,esfera11, esfera12, esfera13, esfera14, esfera15, esfera16, esfera17, esfera18, esfera19, esfera20,tor1, tor2, tor3, tor4,tapete,
    regalo1, regalo2, regalo3, regalo4, regalo5, regalo6, regalo7, regalo8, regalo9, regalo10,regalo11, regalo12, regalo13, regalo14, regalo15, 
    regalo16, regalo17, regalo18, regalo19, regalo20);
    arbol.position.set(x,y,z);
    return arbol;
}

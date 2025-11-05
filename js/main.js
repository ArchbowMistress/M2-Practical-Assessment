console.log("pls play OFF, there's an official remaster on steam but the original can be played for free, its literally a transcendant experience");

import * as THREE from "../js/three.module2.js";
  import { Sky } from '../js/Sky.js';
  import { OrbitControls } from '../js/OrbitControls.js';
  import { OBJLoader } from "../js/OBJLoader.js";

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  10,
  4000
);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMappingExposure = 0.5;
document.body.appendChild(renderer.domElement);
let stars, stars2, stars3, stars4, starGeo;


lighting();

//Main Building Blocks
StartingGround();
MainGround();
BigBuilding();
MediumBuilding();
SmallBuilding();

//Building Details
UnlitDoor();
UnlitWindow();
LitDoor();
LitWindow();

//Other Details
Ladder();
Chests();
Boxes();


particles();
SkyBox();



//OrbitControls
const controls = new OrbitControls( camera, renderer.domElement );
  // controls.update() must be called after any manual changes to the camera's transform
  //Original Camera Position
  camera.position.set( 0, 0, 200 );
  controls.target = new THREE.Vector3(0, 100, -2500);

  console.log(camera.position);
  controls.update();

  controls.keys = {
	LEFT: 'ArrowLeft', //left arrow
	UP: 'ArrowUp', // up arrow
	RIGHT: 'ArrowRight', // right arrow
	BOTTOM: 'ArrowDown' // down arrow
}
controls.listenToKeyEvents(window);
controls.minPolarAngle = Math.PI / 4;
controls.maxPolarAngle = Math.PI / 2;




//StartingGround
function StartingGround()
{
  const floorGeometry = new THREE.BoxGeometry(300,300,25);
  const floorMaterial = new THREE.MeshLambertMaterial({ color: 0xe7cb00 });
  const floor = new THREE.Mesh(floorGeometry, floorMaterial);
  floor.rotation.x = -Math.PI / 2; 
  floor.position.y = -10; 
  scene.add(floor);

  const floor2Geometry = new THREE.BoxGeometry(200,1500,15);
  const floor2 = new THREE.Mesh(floor2Geometry, floorMaterial);
  floor2.rotation.x = -Math.PI / 2; 
  floor2.position.y = -10; 
  floor2.position.z = -850;
  scene.add(floor2);


  //Starting Ground Corners - 1st Part
  const corner1Geometry = new THREE.BoxGeometry(100,80,25);
  const corner1Material = new THREE.MeshLambertMaterial({ color: 0xe7cb00 });

  const corner1 = new THREE.Mesh(corner1Geometry, corner1Material);
  const corner2 = new THREE.Mesh(corner1Geometry, corner1Material);
  const corner3 = new THREE.Mesh(corner1Geometry, corner1Material);
  const corner4 = new THREE.Mesh(corner1Geometry, corner1Material);

  corner1.rotation.x = -Math.PI / 2; 
  corner2.rotation.x = -Math.PI / 2; 
  corner3.rotation.x = -Math.PI / 2; 
  corner4.rotation.x = -Math.PI / 2; 

  //Corner1
  corner1.position.x = 250;
  corner1.position.y = -10; 
  corner1.position.z = -300;
  scene.add(corner1);

  //Corner2
  corner2.position.x = -250;
  corner2.position.y = -10; 
  corner2.position.z = -300;
  scene.add(corner2);

  //Corner3
  corner3.position.x = -250;
  corner3.position.y = -10; 
  corner3.position.z = 300;
  scene.add(corner3);

  //Corner4
  corner4.position.x = 250;
  corner4.position.y = -10; 
  corner4.position.z = 300;
  scene.add(corner4);


  //Starting Ground Corners - 2nd Part
  const corner2Geometry = new THREE.BoxGeometry(55,200,25);
  const corner2Material = new THREE.MeshLambertMaterial({ color: 0xe7cb00 });

  const corner1_2 = new THREE.Mesh(corner2Geometry, corner2Material);
  const corner2_2 = new THREE.Mesh(corner2Geometry, corner2Material);
  const corner3_2 = new THREE.Mesh(corner2Geometry, corner2Material);
  const corner4_2 = new THREE.Mesh(corner2Geometry, corner2Material);

  corner1_2.rotation.x = -Math.PI / 2; 
  corner2_2.rotation.x = -Math.PI / 2; 
  corner3_2.rotation.x = -Math.PI / 2; 
  corner4_2.rotation.x = -Math.PI / 2; 

  //Corner1
  corner1_2.position.x = 273;
  corner1_2.position.y = -10; 
  corner1_2.position.z = -220;
  scene.add(corner1_2);

  //Corner2
  corner2_2.position.x = -273;
  corner2_2.position.y = -10; 
  corner2_2.position.z = -220;
  scene.add(corner2_2);

  //Corner3
  corner3_2.position.x = -273;
  corner3_2.position.y = -10; 
  corner3_2.position.z = 220;
  scene.add(corner3_2);

  //Corner4
  corner4_2.position.x = 273;
  corner4_2.position.y = -10; 
  corner4_2.position.z = 220;
  scene.add(corner4_2);
}


function MainGround()
{
  const floor3Geometry = new THREE.BoxGeometry(1000,500,25);
  const floor3Material = new THREE.MeshLambertMaterial({ color: 0xe7cb00 });
  const floor3 = new THREE.Mesh(floor3Geometry, floor3Material);
  floor3.rotation.x = -Math.PI / 2; 
  floor3.position.y = -10; 
  floor3.position.z = -1500;
  scene.add(floor3);

  const floor4Geometry = new THREE.BoxGeometry(1500,1000,15);
  const floor4 = new THREE.Mesh(floor4Geometry, floor3Material);
  floor4.rotation.x = -Math.PI / 2; 
  floor4.position.y = -10; 
  floor4.position.z = -2200;
  scene.add(floor4);
}




function BigBuilding()
{
  const bigBuildingGeometry = new THREE.BoxGeometry(1400,600,1800);
  const buildingMaterial = new THREE.MeshStandardMaterial({ color: 0xd69e00 });
  const bigBuilding = new THREE.Mesh(bigBuildingGeometry, buildingMaterial);

  bigBuilding.rotation.x = -Math.PI / 2; 
  bigBuilding.position.y = 899; 
  bigBuilding.position.z = -2200;
  scene.add(bigBuilding);
}

function MediumBuilding()
{
  const buildingGeometry = new THREE.BoxGeometry(500,200,800);
  const buildingMaterial = new THREE.MeshStandardMaterial({ color: 0xd69e00 });
  const building = new THREE.Mesh(buildingGeometry, buildingMaterial);

  building.rotation.x = -Math.PI / 2;
  building.position.x = -150; 
  building.position.y = 400; 
  building.position.z = -1800;
  scene.add(building);

}

function SmallBuilding()
{
  const buildingGeometry = new THREE.BoxGeometry(400,250,500);
  const buildingMaterial = new THREE.MeshStandardMaterial({ color: 0xd69e00 });
  const building = new THREE.Mesh(buildingGeometry, buildingMaterial);

  building.rotation.x = -Math.PI / 2; 
  building.position.y = 250; 
  building.position.z = -1570;
  scene.add(building);

}

function UnlitDoor()
{
  const buildingGeometry = new THREE.BoxGeometry(100, 20, 250);
  const buildingMaterial = new THREE.MeshPhongMaterial({ color: 0x4a4539 });
  const building = new THREE.Mesh(buildingGeometry, buildingMaterial);

  building.rotation.x = -Math.PI / 2;
  building.position.x = -60; 
  building.position.y = 130; 
  building.position.z = -1450;
  scene.add(building);

}

function UnlitWindow()
{
  const buildingGeometry = new THREE.BoxGeometry(70, 20, 80);
  const buildingMaterial = new THREE.MeshPhongMaterial({ color: 0x4a4539 });

  const building1 = new THREE.Mesh(buildingGeometry, buildingMaterial);
  const building2 = new THREE.Mesh(buildingGeometry, buildingMaterial);

  building1.rotation.x = -Math.PI / 2;
  building1.position.x = 50; 
  building1.position.y = 200; 
  building1.position.z = -1450;
  scene.add(building1);

  building2.rotation.x = -Math.PI / 2;
  building2.position.x = -160; 
  building2.position.y = 600; 
  building2.position.z = -1700;
  scene.add(building2);

}

function LitDoor()
{
  const buildingGeometry = new THREE.BoxGeometry(100, 20, 250);
  const buildingMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff });
  const building = new THREE.Mesh(buildingGeometry, buildingMaterial);

  building.rotation.x = -Math.PI / 2;
  building.position.x = 400; 
  building.position.y = 130; 
  building.position.z = -1900;
  scene.add(building);

}

function LitWindow()
{
  const buildingGeometry = new THREE.BoxGeometry(70, 20, 80);
  const buildingMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff });

  const building1 = new THREE.Mesh(buildingGeometry, buildingMaterial);
  const building2 = new THREE.Mesh(buildingGeometry, buildingMaterial);
  const building3 = new THREE.Mesh(buildingGeometry, buildingMaterial);
  const building4 = new THREE.Mesh(buildingGeometry, buildingMaterial);
  const building5 = new THREE.Mesh(buildingGeometry, buildingMaterial);

  building1.rotation.x = -Math.PI / 2;
  building1.position.x = 300; 
  building1.position.y = 600; 
  building1.position.z = -1900;
  scene.add(building1);

  building2.rotation.x = -Math.PI / 2;
  building2.position.x = -250; 
  building2.position.y = 1100; 
  building2.position.z = -1900;
  scene.add(building2);

  building3.rotation.x = -Math.PI / 2;
  building3.position.x = -500; 
  building3.position.y = 1100; 
  building3.position.z = -1900;
  scene.add(building3);

  building4.rotation.x = -Math.PI / 2;
  building4.position.x = -250; 
  building4.position.y = 1550; 
  building4.position.z = -1900;
  scene.add(building4);

  building5.rotation.x = -Math.PI / 2;
  building5.position.x = 250; 
  building5.position.y = 1550; 
  building5.position.z = -1900;
  scene.add(building5);

}

function Ladder()
{
  let loader = new OBJLoader();
  loader.load('js/Ladder.obj', function(object){

    object.scale.x = 0.5;
    object.scale.y = 0.5;
    object.scale.z = 0.5;

    object.position.z = -1700;
    object.position.x = -300;

    object.rotation.y = -1.5;
    object.rotation.z = -0.19;
    scene.add(object);
  });

  loader.load('js/Ladder.obj', function(object2){

    object2.scale.x = 0.5;
    object2.scale.y = 0.5;
    object2.scale.z = 0.5;

    object2.position.z = -1700;
    object2.position.x = -300;
    object2.position.y = 300;

    object2.rotation.y = -1.5;
    object2.rotation.z = -0.19;
    scene.add(object2);
  });

  loader.load('js/Ladder.obj', function(object3){

    object3.scale.x = 0.5;
    object3.scale.y = 0.5;
    object3.scale.z = 0.5;

    object3.position.z = -1900;
    object3.position.x = 50;
    object3.position.y = 800;

    object3.rotation.y = -1.5;
    object3.rotation.z = -0.19;
    scene.add(object3);
  });

  loader.load('js/Ladder.obj', function(object4){

    object4.scale.x = 0.5;
    object4.scale.y = 0.5;
    object4.scale.z = 0.5;

    object4.position.z = -1900;
    object4.position.x = 50;
    object4.position.y = 1300;

    object4.rotation.y = -1.5;
    object4.rotation.z = -0.19;
    scene.add(object4);
  });
}

function Chests()
{
  const buildingGeometry = new THREE.BoxGeometry(80,80,80);
  const buildingMaterial = new THREE.MeshStandardMaterial({ color: 0xe7cb00 });
  const building = new THREE.Mesh(buildingGeometry, buildingMaterial);
  const building2 = new THREE.Mesh(buildingGeometry, buildingMaterial);

  building.rotation.x = -Math.PI / 2; 
  building.position.x = -600;
  building.position.y = 40; 
  building.position.z = -1800;
  scene.add(building);

  building2.rotation.x = -Math.PI / 2; 
  building2.position.x = 600;
  building2.position.y = 40; 
  building2.position.z = -1800;
  scene.add(building2);
}

function Boxes()
{
  const cornerGeometry = new THREE.BoxGeometry(25,25,25);
  const cornerMaterial = new THREE.MeshLambertMaterial({ color: 0xe7cb00, transparent: true, opacity: 0.5 });

  const corner1 = new THREE.Mesh(cornerGeometry, cornerMaterial);
  const corner2 = new THREE.Mesh(cornerGeometry, cornerMaterial);
  const corner3 = new THREE.Mesh(cornerGeometry, cornerMaterial);
  const corner4 = new THREE.Mesh(cornerGeometry, cornerMaterial);

  corner1.rotation.x = -Math.PI / 2;
  corner2.rotation.x = -Math.PI / 2; 
  corner3.rotation.x = -Math.PI / 2; 
  corner4.rotation.x = -Math.PI / 2; 

  //Corner1
  corner1.position.x = 273;
  corner1.position.y = 30; 
  corner1.position.z = -220;
  scene.add(corner1);
  //Corner2
  corner2.position.x = -273;
  corner2.position.y = 30; 
  corner2.position.z = -220;
  scene.add(corner2);
  //Corner3
  corner3.position.x = 273;
  corner3.position.y = 30; 
  corner3.position.z = 220;
  scene.add(corner3);
  //Corner4
  corner4.position.x = -273;
  corner4.position.y = 30; 
  corner4.position.z = 220;
  scene.add(corner4);

}



//Sky
function SkyBox()
{
  const sky = new Sky();
  sky.scale.setScalar( 450000 );
  scene.add( sky );

  sky.material.uniforms['turbidity'].value = 1;
  sky.material.uniforms['rayleigh'].value = 3;
  sky.material.uniforms['mieCoefficient'].value = 0.005;
  sky.material.uniforms['mieDirectionalG'].value = 0.8;

  const sun = new THREE.Vector3();
  let elevation = 8;
  let azimuth = 180;

  const phi = THREE.MathUtils.degToRad (90 - elevation);
  const theta = THREE.MathUtils.degToRad(azimuth);

  sun.setFromSphericalCoords(1, phi, theta);

  sky.material.uniforms[ 'sunPosition' ].value.copy( sun );

}

function particles() {
  const points = [];

  for (let i = 0; i < 6000; i++) {
    let star = new THREE.Vector3(
      Math.random() * 600 - 300,
      Math.random() * 600 - 300,
      Math.random() * 600 - 300
    );
    points.push(star);
  }

  starGeo = new THREE.BufferGeometry().setFromPoints(points);

  let sprite = new THREE.TextureLoader().load("assets/images/star.png");
  let starMaterial = new THREE.PointsMaterial({
    color: 0xefffce,
    size: 0.7,
    map: sprite,
  });
  let starMaterial2 = new THREE.PointsMaterial({
    color: 0xefffce,
    size: 0.7,
    map: sprite,
  });

  stars = new THREE.Points(starGeo, starMaterial);
  scene.add(stars);
  //Add another instance of stars, that starts in a higher position
  stars2 = new THREE.Points(starGeo, starMaterial2);
  scene.add(stars2);
  stars2.position.y = 500;
}

function animateParticles() {
    //star pattern randomization toggle
    starGeo.verticesNeedUpdate = true;

    stars.position.y -= 1;
    stars2.position.y -= 1;

    //Reset the position back on top
    if(stars.position.y < -500)
    {
      stars.position.y = 500;

    }//Both instances of stars take turns
    if (stars2.position.y < -500)
    {
      stars2.position.y = 500;
    }
  }


function lighting() {
const TVLight = new THREE.DirectionalLight( 0xffffff, 4 );
TVLight.position.set(-100, 1000, 500);
const TVLight2 = new THREE.DirectionalLight( 0xffffff, 1 );
TVLight2.position.set(100, 1000, -500);

scene.add(TVLight);
scene.add(TVLight2);
}

function animate() {
  requestAnimationFrame(animate);

  animateParticles();
  
  controls.update();
  renderer.render(scene, camera);

  
}

animate();

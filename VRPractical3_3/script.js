let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let wall, light, item, camera, staticscreen, door, button;
let arrayofwalls = [];
let arrayofitems = [];
let arrayofdamndoor = [];
let maze = [
  "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "x--yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy--x",
  "x---y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yyyyyy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-yyyyy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy--yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y--yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy--yyyyyyyyyyyyyyyyyyyyyyyx",
  "xy--y--y--y--y--y--y--yy__yy--y--y--y--y--y--y--yx",
  "xy--y--y--y--y--y--y-y-y__yy--y--y--y--y--y--y-y-x",
  "xyyyyyyyyyyyyyyyyyyyyyyy_yyyyyyyyyyyyyyyyyyyyyyyyx",
  "xxxxxxxxxxxxxxxxxxxxxxxxAxxxxxxxxxxxxxxxxxxxxxxxxx",
];

let scene;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  wall = document.getElementById("wall");
  light = document.getElementById("light");
  item = document.getElementById("item");
  camera = document.querySelector("a-camera");
  staticscreen = document.getElementById("staticscreen");
  door = document.getElementById("door");
  button = document.getElementById("button");
  for(let r = 0; r < maze.length; r++){
    let row = maze[r];
    let cols = row.split("");

    for(let c = 0; c < cols.length; c++){
      if(cols[c] == "x"){
        new Wall(c, 0, r)
      }
      else if(cols[c] == "y"){
        let WALL = new RandomWall(c, 0, r)
        arrayofwalls.push(WALL)
      }
      else if(cols[c] == "-"){
        new Light(c, 0, r)
        let ITEM = new Item(c, 0, r)
        arrayofitems.push(ITEM)
      }
      else if(cols[c] == "A"){
        let DOOR = new Door(c, 1, r)
        arrayofdamndoor.push(DOOR);
        button.addEventListener("click", function(){
          DOOR.opened = true;
          console.log("opened");
        })
      }
    }
  }
  

  setTimeout(loop,100);
})
function loop(){
  for(let i = 0; i < arrayofwalls.length; i++){
    let W = arrayofwalls[i];
    // W.transparent();
  }

  for(let ITEM of arrayofitems){
    if(distance(ITEM.obj, camera) < 0.8){
      camera.sendbacktospawn = true;
      console.log("touched");
      staticscreen.happened = true;
      // window.location.reload()
    }
    if(ITEM.obj.object3D.position.x == 1 && ITEM.obj.object3D.position.z == 1){
      ITEM.remove();
    }
  }
  if(camera.sendbacktospawn){
    let decider = rnd(1, 1000000000000)
    console.log(decider);
    if(decider > 500000000000){
      camera.object3D.position.x = 1;
      camera.object3D.position.y = 1;
      camera.object3D.position.z = 1;
    }
    else if(decider < 500000000000){
      camera.object3D.position.x = 48;
      camera.object3D.position.y = 1;
      camera.object3D.position.z = 1;
    }
    else if(decider == 500000000000){
      camera.object3D.position.x = 24;
      camera.object3D.position.y = 1;
      camera.object3D.position.z = 49; 
    }
    camera.sendbacktospawn = false;
  }
  if(staticscreen.happened == true){
    staticscreen.setAttribute("opacity", 1);
    camera.object3D.position.x = 1;
    camera.object3D.position.y = 1;
    camera.object3D.position.z = 1;
    setTimeout(undostatic, 1000);
  }
  for(let DOOR of arrayofdamndoor){
    DOOR.open()
  }

  window.requestAnimationFrame(loop);
}
function distance(obj1,obj2){
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2) + Math.pow(z1-z2,2));
  return d;
}
function undostatic(){
    staticscreen.happened = false;
    staticscreen.setAttribute("opacity", 0);
}
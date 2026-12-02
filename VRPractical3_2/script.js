let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene;
let truck;
let snowflakes = [];
window.addEventListener("DOMContentLoaded", function(){
  scene = document.querySelector("a-scene");
  truck = document.getElementById("truck");
  truck.x = 0;
  truck.y = 0;
  truck.z = 0;
  truck.dx = 0.01;
  truck.dy = -0.0125;
  truck.dz = 0.01;

  truck.addEventListener("click", function(){
    truck.demolish = true;
  })
  //
  for(let i = 0; i<100; i++){
    let x = rnd(-25, 25);
    let y = rnd(10, 30);
    let z = rnd(-25, 25);
    let s = new Snowflake(x, y, z);
    snowflakes.push(s);
  }




  loop();
})

function loop(){
  if(truck.demolish){
    truck.x += truck.dx;
    if(truck.x > 0.03 || truck.x < -0.03){
      truck.dx *= -1;
    }
    truck.y += truck.dy;
    truck.z += truck.dz;
    if(truck.z > 0.03 || truck.z < -0.03){
      truck.dz *= -1;
    }
    truck.setAttribute("position", {x:truck.x, y:truck.y, z:truck.z});
  }
  for(let i = 0; i<snowflakes.length; i++){
    let s = snowflakes[i];
    s.fall();

  }
  window.requestAnimationFrame(loop);
}
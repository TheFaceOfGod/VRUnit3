let scene;
let truck;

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
    
  window.requestAnimationFrame(loop);
}
let scene, car;


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
  car = new Car(5, 0, -15);

  loop();
})


function loop(){
  car.driveForward();


  window.requestAnimationFrame(loop);
}
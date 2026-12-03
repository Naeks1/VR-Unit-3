class Car{
    constructor(x , y , z){
        this.x = x;
        this.y = y;
        this.z = z;
        this.dx = 0.1;

        this.obj = document.querySelector("#myCar").cloneNode(true);

        this.obj.addEventListener("click", ()=> {
            this.move = true;
            console.log("banana");
        }); 

        this.obj.setAttribute("position", {x:this.x, y:this.y,z:this.z});
        scene.append(this.obj);
    }

    driveForward(){
        if(this.move){
        this.x += this.dx;
        console.log(this.x);
        this.obj.setAttribute("position", {x:this.x , y:0 , z:0});
        }
    }
}
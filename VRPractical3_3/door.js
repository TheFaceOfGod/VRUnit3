class Door{
    constructor(x,y,z){
        this.x = x;
        this.y = y;
        this.z = z;
        this.ry = 90;
        this.dry = 1

        this.obj = door.cloneNode(true);
        this.obj.setAttribute("position", {x:this.x, y:this.y, z:this.z})
        scene.append(this.obj)
        this.obj.addEventListener("click", ()=>{
            this.open = true
        })
    }
    open(){
        if(this.open == true){
            this.ry = this.ry + this.dry
            this.obj.setAttribute("rotation", {x:0, y:this.ry, z:0})
            console.log("opened");
        }
    }
}
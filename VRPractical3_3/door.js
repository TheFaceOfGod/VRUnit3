class Door{
    constructor(x,y,z){
        this.x = x;
        this.y = y;
        this.z = z;
        this.ry = 0;
        this.dry = 1

        this.obj = door.cloneNode()
        door.setAttribute("position", {x:this.x, y:this.y, z:this.z})
        this.obj.append(door)
        this.obj.setAttribute("position", {x:this.x, y:this.y, z:this.z})
        this.obj.setAttribute("rotation", {x:0, y:90, z:0})
        scene.append(this.obj)
        this.obj.addEventListener("click", ()=>{
            this.open = true;
            console.log("opened");
        })
    }
    open(){
        if(this.open == true){
            this.ry = this.ry + this.dry
            this.obj.setAttribute("rotation", {x:0, y:this.ry, z:0})
        }
    }
}
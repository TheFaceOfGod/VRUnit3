class Door{
    constructor(x,y,z){
        this.x = x;
        this.y = y;
        this.z = z;
        this.ry = 90;
        this.dry = 1;

        this.obj = document.createElement("a-entity")

        let thedoor = door.cloneNode(true)
        this.obj.append(thedoor)
        this.obj.setAttribute("position", {x:this.x-0.5, y:this.y, z:this.z})
        this.obj.setAttribute("rotation", {x:0, y:this.ry, z:0})
        scene.append(this.obj)
    }
    open(){
        if(this.opened == true){
            this.ry = this.ry + this.dry
            this.obj.setAttribute("rotation", {x:0, y:this.ry, z:0})
            if(this.ry > 180){
                this.dry = 0;
            }
        }
    }
}
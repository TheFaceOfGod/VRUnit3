class Item{
    constructor(x,y,z){
        this.x = x;
        this.y = y;
        this.z = z;

        this.obj = door.cloneNode(true);
        this.obj.setAttribute("position", {x:this.x, y:y, z:this.z})
        scene.append(this.obj)
    }
}
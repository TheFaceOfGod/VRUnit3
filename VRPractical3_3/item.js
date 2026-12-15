class Item{
    constructor(x,y,z){
        this.x = x;
        this.y = y;
        this.z = z;
        this.exist = rnd(1,75);

        this.obj = item.cloneNode(true);
        this.obj.setAttribute("position", {x:this.x, y:0.3, z:this.z})
        if(this.exist == 14){
            scene.append(this.obj)
        }
    }
}
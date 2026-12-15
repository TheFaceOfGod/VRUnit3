class Light{
    constructor(x,y,z){
        this.x = x;
        this.y = y;
        this.z = z;
        this.exist = rnd(1,30);

        this.obj = light.cloneNode(true);
        this.obj.setAttribute("position", {x:this.x, y:2.8, z:this.z})
        if(this.exist == 7){
            scene.append(this.obj)
        }
    }
}
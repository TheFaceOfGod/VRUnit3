class Wall{
    constructor(x,y,z){
        this.x = x;
        this.y = y;
        this.z = z;
        this.dy = 0.01;
        this.exist = rnd(1,3);
        this.obj = document.createElement("a-entity")

        let wall1 = wall.cloneNode(true);
        wall1.setAttribute("position", {x:0, y:0.5, z:0})
        this.obj.append(wall1)
        let wall2 = wall.cloneNode(true);
        wall2.setAttribute("position", {x:0, y:1.5, z:0})
        this.obj.append(wall2)
        let wall3 = wall.cloneNode(true);
        wall3.setAttribute("position", {x:0, y:2.5, z:0})
        this.obj.append(wall3)

        this.obj.setAttribute("position", {x:this.x, y:this.y, z:this.z})
        scene.append(this.obj)
    }
}
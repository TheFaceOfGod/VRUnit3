class RandomWall{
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
        console.log(this.exist)
        if(this.exist == 2){
            scene.append(this.obj)
        }
        // this.obj.addEventListener("click", ()=>{
        //     this.nomore = true;
        //     console.log("clicked")
        // })
    }
    // transparent(){
    //     if(this.nomore){
    //         this.obj.setAttribute("position", {x:this.x, y:-100, z:this.z})
    //     }
    // }
}
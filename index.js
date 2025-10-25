let img=document.createElement("img");
img.id="PacMan";
 function create(){
    img.style.height="30px";
    img.style.width="30px";
    img.style.position="absolute";
    img.style.left="100px";
    img.style.top="100px";
    img.src="PacMan1.png"
    document.body.appendChild(img);
}
let position=100;
let velocity=20;
let images=["PacMan1.png","PacMan2.png"];
let image=["PacMan3.png","PacMan4.png"];
let focus1=0;
let doc=0;
    function move(){
        position=position+velocity;
        img.style.left=position+"px";
        
        if(position<0||position>200){
            velocity=-velocity;
        }
        if(velocity>0){
           focus1=(focus1+1)%2;
           img.src=images[focus1];
        }
        else{
           doc=(doc+1)%2;
           img.src=image[doc];
        }
        setTimeout(move,500);
    }
    
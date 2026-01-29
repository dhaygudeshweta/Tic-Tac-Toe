let btn =document.querySelectorAll(".box");
let turnX=true;//playerx,player0
let count=0;//to count draw
btn.forEach((box) =>
{
    box.addEventListener("click",()=>{
        if(turnX)
            {
        box.innerText="X";
        turnX=false;
     }
       else{
         box.innerText="O";
          turnX=true;
       }
       count++;
       console.log(count);

    });

});

// for(let i=0;i<btn.length;i++ ){
//      btn[i].addEventListner("click",function(){


//     console.log("button clicked");
   
// })  ;
    
// }

  

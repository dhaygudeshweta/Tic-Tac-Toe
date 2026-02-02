let btn =document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnX=true;//playerx,player0
let count=0;//to count draw


const winpattern=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]

];
const resetGame = () => {
  turnO = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
};

const gameDraw = () => {
  msg.innerText = `Game was a Draw.`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};
const disableBoxes = () => {
  for (let box of btn) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of btn) {
    box.disabled = false;
    box.innerText = "";
  }
};

const showWinner=(winner)=>
{
    msg.innerText=`congratulations winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const checkWinner=()=>{
for(let pattern of winpattern)
{
    let posval0=btn[pattern[0]].innerText;
    let posval1=btn[pattern[1]].innerText;
    let posval2=btn[pattern[2]].innerText;
    if(posval0!="" && posval1!="" && posval2!="")
    {
        if(posval0===posval1&& posval1===posval2)
        {
            showWinner(posval0);
           return true;
          
        }
    }


}

}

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
       box.disabled = true;
       
       checkWinner();
       let isWinner = checkWinner();

    if (count === 9 && !isWinner) {
      gameDraw();
    }

    });

});
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);

// for(let i=0;i<btn.length;i++ ){
//      btn[i].addEventListner("click",function(){


//     console.log("button clicked");
   
// })  ;
    
// }

  

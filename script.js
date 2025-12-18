document.addEventListener('DOMContentLoaded', function() {
const startButton = document.getElementById("start");
 let previousVal="";
    let currentVal ="";
      startButton.addEventListener('click', function(e){

            gamePlay();
            

        })
    
function gamePlay()
{
    
    startButton.textContent="Next";
   
 
    if(isWin()===false)
    {
        let position = getPosition();
        alert(position)
        const currentCell = document.getElementById(position);
        if(currentCell.textContent!=="")
        {
            if(previousVal==="" || previousVal==="O")
    {
        currentVal="X"
        currentCell.textContent=currentVal;
        previousVal=currentCell.textContent;
    }
    else {
        currentVal="O"
        currentCell.textContent=currentVal;
        previousVal=currentCell.textContent;
    }
        }

        if(isWin())
        {
            startButton.textContent="Start Again";
        }
    }

}

function isWin()
{
     const startButton = document.getElementById("start");
     const result = false;
    if(document.getElementById("0 0").textContent==="X" && document.getElementById("0 1").textContent==="X" && document.getElementById("0 2").textContent==="X")
        {
            startButton.textContent="X Won"
            result=true;
        }
     if(document.getElementById("1 0").textContent==="X" && document.getElementById("1 1").textContent==="X" && document.getElementById("1 2").textContent==="X")
        {
            startButton.textContent="X Won"
            result=true;
        }

    if(document.getElementById("2 0").textContent==="X" && document.getElementById("2 1").textContent==="X" && document.getElementById("2 2").textContent==="X")
        {
            startButton.textContent="X Won"
            result=true;
        }

        if(document.getElementById("0 0").textContent==="X" && document.getElementById("1 0").textContent==="X" && document.getElementById("2 0").textContent==="X")
        {
            startButton.textContent="X Won"
            result=true;
        }
        if(document.getElementById("0 1").textContent==="X" && document.getElementById("1 1").textContent==="X" && document.getElementById("2 1").textContent==="X")
        {
            startButton.textContent="X Won"
            result=true;
        }

        if(document.getElementById("0 2").textContent==="X" && document.getElementById("1 2").textContent==="X" && document.getElementById("2 2").textContent==="X")
        {
            startButton.textContent="X Won"
            result=true;
        }
        
        if(document.getElementById("0 0").textContent==="X" && document.getElementById("1 1").textContent==="X" && document.getElementById("2 2").textContent==="X")
        {
            startButton.textContent="X Won"
            result=true;
        }
        //======== "O" WIN CONDITIONS=========//

            if(document.getElementById("0 0").textContent==="O" && document.getElementById("0 1").textContent==="0" && document.getElementById("0 2").textContent==="O")
        {
            startButton.textContent="O Won"
            result=true;
        }
     if(document.getElementById("1 0").textContent==="O" && document.getElementById("1 1").textContent==="O" && document.getElementById("1 2").textContent==="O")
        {
            startButton.textContent="O Won"
            result=true;
        }

    if(document.getElementById("2 0").textContent==="O" && document.getElementById("2 1").textContent==="O" && document.getElementById("2 2").textContent==="O")
        {
            startButton.textContent="O Won"
            result=true;
        }

        if(document.getElementById("0 0").textContent==="O" && document.getElementById("1 0").textContent==="O" && document.getElementById("2 0").textContent==="O")
        {
            startButton.textContent="O Won"
            result=true;
        }
        if(document.getElementById("0 1").textContent==="O" && document.getElementById("1 1").textContent==="O" && document.getElementById("2 1").textContent==="O")
        {
            startButton.textContent="O Won"
            result=true;
        }

        if(document.getElementById("0 2").textContent==="O" && document.getElementById("1 2").textContent==="O" && document.getElementById("2 2").textContent==="O")
        {
            startButton.textContent="O Won"
            result=true;
        }
        
        if(document.getElementById("0 0").textContent==="O" && document.getElementById("1 1").textContent==="O" && document.getElementById("2 2").textContent==="O")
        {
            startButton.textContent="O Won"
            result=true;
        }
        
  return result;
}



function getPosition()
{
    let max = 3;
let row = Math.floor(Math.random() * max);
let col = Math.floor(Math.random() * max);
let position = row+" "+col
return position;
}
});
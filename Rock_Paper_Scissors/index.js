const choices=["rock","paper","scissors"];
const playerDisplay=document.getElementById("playerDisplay");
const computerDisplay=document.getElementById("computerDisplay");
const resultDisplay=document.getElementById("resultDisplay");

function playGame(playerchoice){
    const computerchoice=choices[Math.floor(Math.random()*3)];
    let result="";
    if (playerchoice === computerchoice){
        result="IT'S A TIE";
    }
    else{
        switch(playerchoice){
            case "rock":
                result= (computerchoice==="scissors")? "you win": "you lose";
                break;
            case "paper":
                result=(computerchoice==="rock")? "you win" : "you lose";
                break;
            case "scissors":
                result=(computerchoice==="paper")? "you win" : "you lose";
                break;
            

        }
    }
    playerDisplay.textContent=`Player: ${playerchoice}`;
    computerDisplay.textContent=`Computer: ${computerchoice}`;
    resultDisplay.textContent=result;


}
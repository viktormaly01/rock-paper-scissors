let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    let randomNumber = Math.floor(Math.random() * 99) + 1;
    
    if (randomNumber <= 33){
        return "rock";
    } else if(randomNumber <= 66){
        return "paper";
    } else{
        return "scissors";
    }
}
console.log(getComputerChoice());


function getHumanChoice(){
   const userChoice = prompt("What is your choice");

   return userChoice;
}
console.log(getHumanChoice());

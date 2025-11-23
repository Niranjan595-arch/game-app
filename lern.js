const prompt= require("prompt-sync")()


let tie=0;
let win=0;
let lose=0;

const choices=prompt("Enter Rock Paper Scissors: ")

if (choices!=="Rock"&&choices!=="Paper"&&choices!=="Scissors") {

    console.log("Enter a valid choice");
    
    
}




const choice=["Rock","Paper","Scissors"]

const index=Math.round(Math.random()*2);
const computerguess=choice[index]

if (computerguess==choices) {
    console.log("draw");
    tie++
    
    
} else if(


(computerguess=="Rock"&& choices=="Scissors")||
(computerguess=="Paper" &&choices=="Rock")||
(computerguess=="Scissors" && choices=="Paper")




){
    console.log("Won");
    win++
    
}else{
    console.log("Lost");
    lose++;
    
}


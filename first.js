let userscore=0;
let compscore=0;

const userScorepara=document.querySelector("#user-score");
const compScorepara=document.querySelector("#comp-score");

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const genCompChoice=()=>{
    const options=["rock","paper","scissor"];
   const randidx=Math.floor(Math.random()*3);
    return options[randidx];
}
const drawGame=()=>{
    msg.innerText="game was draw.Play Again"
    msg.style.backgroundColor="#081b31";

};

const showWinner=(userWin,userchoice,compChoice)=>{
    if(userWin){
        userscore++;
        userScorepara.innerText=userscore;
        msg.innerText=`Yow Win Congrats Your ${userchoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        compscore++;
        compScorepara.innerText=compscore;
        msg.innerText=`You Loss ${compChoice} beats your ${userchoice}`;
        msg.style.backgroundColor="red";
    }
};

const playGame=(userchoice)=>{
    console.log("user choice",userchoice);

const compChoice=genCompChoice();
console.log("comp choice = ",compChoice);
if(compChoice===userchoice){

drawGame();
}
else{
let userWin=true;
if(userchoice==="rock"){

    userWin=compChoice==="paper"?false:true;
} else if(userchoice==="paper"){

    userWin=compChoice==="scissor"?false:true;
} else{
   
    userWin=compChoice==="rock"?false:true;
}
showWinner(userWin,userchoice,compChoice)
}
};



choices.forEach((choice)=>{
    
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
        playGame(userchoice);
    });
});
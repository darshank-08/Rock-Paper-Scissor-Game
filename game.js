let playerMove = "";
let computerMove = "";

let score = {
     win: 0,
     lose: 0,
     draw: 0
}

function computerMovePicker(){
    let computerMoveNum = Math.floor(Math.random()*3 + 1);
    // console.log(computerMoveNum);

    if(computerMoveNum == 1){
        computerMove = "Rock";
    }else if(computerMoveNum == 2){
        computerMove = "Paper";
    }else if(computerMoveNum == 3){
        computerMove = "Scissor";
    }
}


$("#rock-btn").click(function(){
    playerMove = "Rock";
    computerMovePicker();
    rock();
    $("#score").html("Win: " + score.win + " Lose: " + score.lose + " Draw " + score.draw);
})

$("#paper-btn").click(function(){
    playerMove = "Paper";
    computerMovePicker();
    paper();
    $("#score").html("Win: " + score.win + " Lose: " + score.lose + " Draw " + score.draw);
})

$("#scissor-btn").click(function(){
    playerMove = "Scissor";
    computerMovePicker();
    scissor();
    $("#score").html("Win: " + score.win + " Lose: " + score.lose + " Draw " + score.draw);
})



// if rock picked then Resut ?
function rock(){
    if(computerMove === "Rock"){
        $("#title").html("Game Draw &#128548");
        soundEffects("draw");
        score.draw++;
    }else if(computerMove === "Paper"){
        $("#title").html("You Lost &#128534");
        soundEffects("lost");
        score.lose++;
    }else if(computerMove === "Scissor"){
        $("#title").html("You Won &#129395");
        soundEffects("yeah");
        score.win++;
    }
}

// if paper picked then Resut ?
function paper(){
    if(computerMove === "Rock"){
        $("#title").html("You Won &#129395");
        soundEffects("yeah");
        score.win++;
    }else if(computerMove === "Paper"){
        $("#title").html("Game Draw &#128548");
        soundEffects("draw");
        score.draw++;
    }else if(computerMove === "Scissor"){
        $("#title").html("You Lost &#128534");
        soundEffects("lost");
        score.lose++;
    }
}

// if scissor picked then Resut ?
function scissor(){
    if(computerMove === "Rock"){
        $("#title").html("You Lost &#128534");
        soundEffects("lost");
        score.lose++;
    }else if(computerMove === "Paper"){
        $("#title").html("You Won &#129395");
        soundEffects("yeah");
        score.win++
    }else if(computerMove === "Scissor"){
        $("#title").html("Game Draw &#128548");
        soundEffects("draw");
        score.draw++;
    }
}

$("#reset").click(function(){
    playerMove = "";
    computerMove = "";

    score.win = 0;
    score.lose = 0;
    score.draw = 0;

    $("#title").html("Rock Paper Scissor &#127918");
    $("#score").html("(Scorecard)");
    soundEffects("reset");
})

function soundEffects(sound){
    let audio = new Audio("./sounds/" + sound  + ".mp3");
    audio.play();
}
var userScore = 0
var aiScore = 0

var msg = document.getElementById("msg")
var userScoreText = document.getElementById("userScore")
var aiScoreText = document.getElementById("aiScore")
var computerText = document.getElementById("computer")

function playGame(userChoice){

    var options = ["rock","paper","scissor"]
    var random = Math.floor(Math.random()*3)
    var computerChoice = options[random]

    computerText.innerText = "Computer Choice: " + computerChoice

    if(userChoice === computerChoice){
        msg.innerText = "Match Draw 🤝"
    }

    else if(
        (userChoice === "rock" && computerChoice === "scissor") ||
        (userChoice === "scissor" && computerChoice === "paper") ||
        (userChoice === "paper" && computerChoice === "rock")
    ){
        userScore++
        userScoreText.innerText = userScore
        msg.innerText = "You Win 🎉"
    }

    else{
        aiScore++
        aiScoreText.innerText = aiScore
        msg.innerText = "Computer Wins 🤖"
    }
}

function resetGame(){
    userScore = 0
    aiScore = 0

    userScoreText.innerText = 0
    aiScoreText.innerText = 0

    msg.innerText = "Choose your move"
    computerText.innerText = "Computer Choice:"
}
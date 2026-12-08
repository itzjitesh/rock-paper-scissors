const choiceOptions = ["Rock", "Paper", "Scissors"];
const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissors = document.getElementById("scissors");
let userOptions;
let compOptions;

rock.addEventListener("click", function() {
    userOptions = ("Rock").toLowerCase();
    compChoice();
    checkResult();
});
paper.addEventListener("click", function() {
    userOptions = ("Paper").toLowerCase();
    compChoice();
    checkResult();
});
scissors.addEventListener("click", function() {
    userOptions = ("Scissors").toLowerCase();
    compChoice();
    checkResult();
});

// let computer;

function compChoice() {
compOptions = choiceOptions[Math.floor(Math.random() * 3)];
compOptions = compOptions.toLowerCase();
}

// userOptions = userOptions.toLowercase();

function checkResult () {
    if (userOptions === compOptions) {
        alert("It's tie.")
    }
    else if( userOptions === "rock" && compOptions === "scissors" || 
             userOptions === "paper" && compOptions === "rock" ||
             userOptions === "scissors" && compOptions === "paper"
            ) {
                alert("You win!")
            }
    else {
        alert("Computer wins.");
    }
    console.log(userOptions, compOptions);
}



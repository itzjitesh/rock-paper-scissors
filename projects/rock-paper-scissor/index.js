// const choiceOptions = ["Rock", "Paper", "Scissors"];
// const rock = document.getElementById("rock");
// const paper = document.getElementById("paper");
// const scissors = document.getElementById("scissors");
// let userOptions;
// let compOptions;

// rock.addEventListener("click", function() {
//     userOptions = ("Rock").toLowerCase();
//     compChoice();
//     checkResult();
// });
// paper.addEventListener("click", function() {
//     userOptions = ("Paper").toLowerCase();
//     compChoice();
//     checkResult();
// });
// scissors.addEventListener("click", function() {
//     userOptions = ("Scissors").toLowerCase();
//     compChoice();
//     checkResult();
// });

// // let computer;

// function compChoice() {
// compOptions = choiceOptions[Math.floor(Math.random() * 3)];
// compOptions = compOptions.toLowerCase();
// }

// // userOptions = userOptions.toLowercase();

// function checkResult () {
//     if (userOptions === compOptions) {
//         alert("It's tie.")
//     }
//     else if( userOptions === "rock" && compOptions === "scissors" || 
//              userOptions === "paper" && compOptions === "rock" ||
//              userOptions === "scissors" && compOptions === "paper"
//             ) {
//                 alert("You win!")
//             }
//     else {
//         alert("Computer wins.");
//     }
//     console.log(userOptions, compOptions);
// }

const moves = ["rock", "paper", "scissors"];

// Load the saved score from the browser, or start from zero
const score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  losses: 0,
  ties: 0
};

const resultElement = document.getElementById("result");
const picksElement = document.getElementById("picks");
const scoreElement = document.getElementById("score");

document.getElementById("rock").addEventListener("click", function () {
  playGame("rock");
});
document.getElementById("paper").addEventListener("click", function () {
  playGame("paper");
});
document.getElementById("scissors").addEventListener("click", function () {
  playGame("scissors");
});
document.getElementById("reset").addEventListener("click", resetScore);

updateScore();

function pickComputerMove() {
  const randomIndex = Math.floor(Math.random() * moves.length);
  return moves[randomIndex];
}

function getResult(userMove, computerMove) {
  if (userMove === computerMove) {
    return "tie";
  }

  if (
    (userMove === "rock" && computerMove === "scissors") ||
    (userMove === "paper" && computerMove === "rock") ||
    (userMove === "scissors" && computerMove === "paper")
  ) {
    return "win";
  }

  return "lose";
}

function playGame(userMove) {
  const computerMove = pickComputerMove();
  const result = getResult(userMove, computerMove);

  if (result === "win") {
    score.wins++;
  } else if (result === "lose") {
    score.losses++;
  } else {
    score.ties++;
  }

  // Save the score so it survives a page refresh
  localStorage.setItem("score", JSON.stringify(score));

  showResult(result, userMove, computerMove);
  updateScore();
}

function showResult(result, userMove, computerMove) {
  if (result === "win") {
    resultElement.textContent = "You win!";
  } else if (result === "lose") {
    resultElement.textContent = "You lose.";
  } else {
    resultElement.textContent = "It's a tie.";
  }
  resultElement.className = `result ${result}`;

  picksElement.innerHTML = `
    <div class="pick">
      <img src="images/${userMove}.svg" alt="${userMove}">
      <span>You</span>
    </div>
    <span class="vs">vs</span>
    <div class="pick">
      <img src="images/${computerMove}.svg" alt="${computerMove}">
      <span>Computer</span>
    </div>
  `;
}

function updateScore() {
  scoreElement.textContent = `Wins: ${score.wins} · Losses: ${score.losses} · Ties: ${score.ties}`;
}

function resetScore() {
  score.wins = 0;
  score.losses = 0;
  score.ties = 0;
  localStorage.removeItem("score");

  resultElement.textContent = "Make your move";
  resultElement.className = "result";
  picksElement.innerHTML = "";
  updateScore();
}




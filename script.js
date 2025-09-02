const rps = ["R", "P", "S"];
let humanScore = 0;
let cpuScore = 0;

function getComputerChoice() {
  let x = Math.random();
  if (x < 1 / 3) {
    return "R"; //rock
  } else if (x < 2 / 3) {
    return "P"; //paper
  } else {
    return "S"; //scissors
  }
}
function getHumanChoice(pm) {
  let y = prompt(pm)?.toUpperCase();

  if (y && rps.includes(y)) {
    return y;
  }
  getHumanChoice(
    "Try Again! Choose one from Rock(R), Paper(P) or Scissors(S): "
  );
}

function playRound() {
  let cpuChoice = getComputerChoice();
  let humanChoice = getHumanChoice(
    "Choose Your Warrior! Rock(R), Paper(P) or Scissors(S)"
  );
  console.log(cpuChoice, humanChoice);
  let inp = new Set([cpuChoice, humanChoice]);
  let gameBoard = new Map();
  gameBoard[cpuChoice] = "CPU";
  gameBoard[humanChoice] = "Human";

  if (inp.size == 1) {
    return console.log("It's a Tie");
  } else if (inp.symmetricDifference(new Set(["R", "P"])).size == 0) {
    console.log(`${gameBoard["P"]} (Paper) beats ${gameBoard["R"]} (Rock)`);

    switch (gameBoard["P"]) {
      case "CPU":
        computerScore += 1;
      case "Human":
        humanScore += 1;
    }
  } else if (inp.symmetricDifference(new Set(["P", "S"])).size == 0) {
    console.log(`${gameBoard["S"]} (Scissors) beats ${gameBoard["P"]} (Paper)`);
    switch (gameBoard["S"]) {
      case "CPU":
        computerScore += 1;
      case "Human":
        humanScore += 1;
    }
  } else if (inp.symmetricDifference(new Set(["R", "S"])).size == 0) {
    console.log(`${gameBoard["R"]} (Rock) beats ${gameBoard["S"]} (Scissors)`);
    switch (gameBoard["R"]) {
      case "CPU":
        computerScore += 1;
      case "Human":
        humanScore += 1;
    }
  }
  console.log(`You: ${humanScore}, 'CPU':${cpuScore}`);
}
while (true) {
  playRound();
  if (!confirm("Wanna Play Another Round")) {
    break;
  }
}

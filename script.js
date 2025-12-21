const rps = {'r':"🪨","p":"📰",'s':"✂️"};
let humanScore = 0;
let cpuScore = 0;
let first = true;
let uname = null;

function getComputerChoice() {
  let x = Math.random();
  if (x < 1 / 3) {
    return "r"; //rock
  } else if (x < 2 / 3) {
    return "p"; //paper
  } else {
    return "s"; //scissors
  }
}

function playRound(arg) {
  console.log(document.getElementById('cpuScore').value)
  if(first){
    document.getElementById('msg').style['display'] = "none"
    document.getElementById('choice').style['display'] = 'table'
    document.getElementById('pts').style['display'] = 'table'
    document.getElementById('pr').style['display'] = 'block'
    first = false
  }
  let cpuChoice = getComputerChoice();
  let humanChoice = arg
  document.getElementById('humanChoice').textContent = rps[humanChoice]
  document.getElementById('cpuChoice').textContent = rps[cpuChoice]
  //console.log(cpuChoice, humanChoice);
  let inp = new Set([cpuChoice, humanChoice]);
  let gameBoard = {};
  gameBoard[cpuChoice] = "CPU";
  gameBoard[humanChoice] = userName;

  if (inp.size == 1) {
    alert(`It's a Tie!`)
  } else if (inp.symmetricDifference(new Set(["r", "p"])).size == 0) {
    alert(`${gameBoard["p"]} (Paper) beats ${gameBoard["r"]} (Rock)`);
    switch (gameBoard["p"]) {
      case "CPU":
        cpuScore += 1;
        break;
      case userName:
        humanScore += 1;
        break;
    }
  } else if (inp.symmetricDifference(new Set(["p", "s"])).size == 0) {
    alert(`${gameBoard["s"]} (Scissors) beats ${gameBoard["p"]} (Paper)`);
    switch (gameBoard["s"]) {
      case "CPU":
        cpuScore += 1;
        break;
      case userName:
        humanScore += 1;
        break;
    }
  } else if (inp.symmetricDifference(new Set(["r", "s"])).size == 0) {
    alert(`${gameBoard["r"]} (Rock) beats ${gameBoard["s"]} (Scissors)`);
    switch (gameBoard["r"]) {
      case "CPU":
        cpuScore += 1;
        break;
      case userName:
        humanScore += 1;
        break;
    }
  }
  document.getElementById('cpuScore').textContent = cpuScore
  document.getElementById('humanScore').textContent = humanScore
}

let startBtn = document.getElementById("start");
let entry = document.getElementById("name");
let userName = null;

function start(){
    userName = entry.value;
    document.getElementById('login').remove()
    document.getElementById('game').style['display'] = 'flex'
    document.getElementById('uname').textContent = userName
    document.getElementById('msg').textContent = `Hey ${userName}, Make Your Choice!`
}
startBtn.addEventListener('click',start)
document.getElementById('r').addEventListener('click',() => playRound('r'))
document.getElementById('p').addEventListener('click',() => playRound('p'))
document.getElementById('s').addEventListener('click',() => playRound('s'))
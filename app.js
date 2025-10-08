console.log("Button Clicked!")

let home = 0;
let away = 0;

const homeScoreEl = document.getElementById('home-score');
const awayScoreEl = document.getElementById('away-score');


let = userInput = ""

function renderScores() {
  homeScoreEl.textContent = home;
  awayScoreEl.textContent = away;
}

function scorePoint(team, points) {
  if (team === "home") {
    home = home + points;
  }
  else if (team === "away") {
    away = away + points;
  }
  renderScores();
  winningScore();
}

function resetScores() {
  home = 0;
  away = 0;
  renderScores();
}


function winningScore() {
  if (home >= 10) {
    window.alert('🎉🎊 10 points!! Home Wins!! 🎉🎊');
    resetScores();
  } else if (away >= 10) {
    window.alert('🎉🎊 10 points!! Away Wins!! 🎉🎊');
    resetScores();
  }
}


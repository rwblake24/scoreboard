console.log("Button Clicked!")

let home = 0;
let away = 0;

let homeScoreEl = document.getElementById('home-score');

let awayScoreEl = document.getElementById('away-score');


let = userInput = ""



// home
function renderHome() {
  homeScoreEl.textContent = home;
}

function homePlus1() {
  console.log('1')
  home = home + 1;
  renderHome();
  winningScore();
}

function homePlus3() {
  console.log('3')
  home = home + 3;
  renderHome();
  winningScore();
}

function homeMinus1() {
  console.log('-1')
  home = home - 1;
  renderHome();
  winningScore();
}

renderHome();


//Away

function renderAway() {
  awayScoreEl.textContent = away;
}

function awayPlus1() {
  console.log('1')
  away = away + 1;
  renderAway();
  winningScore();
}
function awayPlus3() {
  console.log('3')
  away = away + 3;
  renderAway();
  winningScore();
}

function awayMinus1() {
  console.log('-1')
  away = away - 1;
  renderAway();
  winningScore();
}

renderAway();

// reset

function renderScores() {
  document.getElementById('home-score').textContent = home;
  document.getElementById('away-score').textContent = away;
}

function resetScores() {
  home = 0;
  away = 0;
  renderScores();
}

renderScores();



function winningScore() {
  if (home >= 10) {
    window.alert('🎉🎊 10 points!! Home Wins!! 🎉🎊');
    resetScores();
  } else if (away >= 10) {
    window.alert('🎉🎊 10 points!! Away Wins!! 🎉🎊');
    resetScores();
  }
}


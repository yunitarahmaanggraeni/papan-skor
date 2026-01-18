// State Variables
let scoreTeamA = 0;
let scoreTeamB = 0;

// DOM Elements
const setupScreen = document.getElementById("setup-screen");
const matchScreen = document.getElementById("match-screen");
const elScoreA = document.getElementById("scoreA");
const elScoreB = document.getElementById("scoreB");

// Fungsi Transisi ke Halaman Game
function startGame() {
  const nameA = document.getElementById("inputTeamA").value || "Team A";
  const nameB = document.getElementById("inputTeamB").value || "Team B";

  document.getElementById("displayTeamA").innerText = nameA;
  document.getElementById("displayTeamB").innerText = nameB;

  setupScreen.style.opacity = "0";
  setupScreen.style.transform = "scale(0.9)";

  setTimeout(() => {
    setupScreen.style.display = "none";
    matchScreen.style.display = "flex";
    setTimeout(() => {
      matchScreen.style.opacity = "1";
    }, 50);
  }, 500);
}

// Fungsi Menambah Skor
function addScore(team, event) {
  if (team === "A") {
    scoreTeamA++;
    updateDisplay(elScoreA, scoreTeamA);
  } else {
    scoreTeamB++;
    updateDisplay(elScoreB, scoreTeamB);
  }

  if (event) createRipple(event);
}

// Fungsi Mengurangi Skor
function minusScore(team) {
  if (team === "A" && scoreTeamA > 0) {
    scoreTeamA--;
    updateDisplay(elScoreA, scoreTeamA);
  } else if (team === "B" && scoreTeamB > 0) {
    scoreTeamB--;
    updateDisplay(elScoreB, scoreTeamB);
  }
}

// Fungsi Update Tampilan + Animasi Pop
function updateDisplay(element, score) {
  element.innerText = score;
  element.classList.add("pop");
  setTimeout(() => {
    element.classList.remove("pop");
  }, 150);
}

// Fungsi Reset Skor
function resetScores() {
  scoreTeamA = 0;
  scoreTeamB = 0;
  elScoreA.innerText = 0;
  elScoreB.innerText = 0;
}

// Fungsi Game Baru
function newGame() {
  resetScores();
  matchScreen.style.opacity = "0";
  setTimeout(() => {
    matchScreen.style.display = "none";
    setupScreen.style.display = "flex";
    setupScreen.style.transform = "scale(1)";
    setTimeout(() => {
      setupScreen.style.opacity = "1";
    }, 50);
  }, 500);
}

// Efek Ripple Visual
function createRipple(event) {
  const button = event.currentTarget;
  const circle = document.createElement("span");
  const diameter = Math.max(button.clientWidth, button.clientHeight);
  const radius = diameter / 2;

  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
  circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
  circle.classList.add("ripple");

  const ripple = button.getElementsByClassName("ripple")[0];
  if (ripple) {
    ripple.remove();
  }

  button.appendChild(circle);
}

// Shortcut Keyboard
document.addEventListener("keydown", (e) => {
  if (matchScreen.style.display === "flex") {
    if (e.key === "a" || e.key === "A") {
      addScore("A");
    } else if (e.key === "b" || e.key === "B") {
      addScore("B");
    } else if (e.key === "r" || e.key === "R") {
      resetScores();
    }
  }
});

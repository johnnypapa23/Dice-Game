"use strict";

let scores = [0, 0];
let currentScore = 0;
let activePlayer = 0;
let playing = true;

const scoreEls = [document.getElementById('score-0'), document.getElementById('score-1')];
const currentEls = [document.getElementById('current-0'), document.getElementById('current-1')];
const playerEls = [document.getElementById('player-0'), document.getElementById('player-1')];
const diceEl = document.getElementById('dice');
const rollBtn = document.getElementById('roll-btn');
const holdBtn = document.getElementById('hold-btn');
const resetBtn = document.getElementById('reset-btn');
const winnerMsg = document.getElementById('winner-message');

function switchPlayer() {
  currentEls[activePlayer].textContent = 0;
  currentScore = 0;
  playerEls[activePlayer].classList.remove('active');
  activePlayer = activePlayer === 0 ? 1 : 0;
  playerEls[activePlayer].classList.add('active');
}

function checkWinner() {
  if (scores[activePlayer] >= 100) {
    playing = false;
    playerEls[activePlayer].classList.add('winner');
    playerEls[activePlayer].classList.remove('active');
    diceEl.style.display = 'none';
    // Display winner message
    winnerMsg.textContent = `🎉 Player ${activePlayer + 1} Wins!`;
    rollBtn.disabled = true;
    holdBtn.disabled = true;
  }
}

rollBtn.addEventListener('click', function() {
  if (playing) {
  const dice = Math.floor(Math.random() * 6) + 1;
  // Use local images for dice faces, e.g., img/dice-1.png, img/dice-2.png, etc.
  diceEl.src = `./img/dice-${dice}.png`;
  diceEl.style.display = 'block';

    if (dice !== 1) {
      currentScore += dice;
      // Show the latest dice number in 'Current' section
      currentEls[activePlayer].textContent = dice;
      // Update total score immediately
      scores[activePlayer] += dice;
      scoreEls[activePlayer].textContent = scores[activePlayer];
      checkWinner();
      if (!playing) return;
    } else {
      switchPlayer();
    }
  }
});

holdBtn.addEventListener('click', function() {
  if (playing) {
    // Do not add currentScore again, just switch player
    switchPlayer();
  }
});

resetBtn.addEventListener('click', function() {
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;
  scoreEls[0].textContent = 0;
  scoreEls[1].textContent = 0;
  currentEls[0].textContent = 0;
  currentEls[1].textContent = 0;
  playerEls[0].classList.add('active');
  playerEls[1].classList.remove('active');
  playerEls[0].classList.remove('winner');
  playerEls[1].classList.remove('winner');
  diceEl.src = './img/idle dice .png';
  diceEl.style.display = 'block';
  winnerMsg.textContent = '';
  rollBtn.disabled = false;
  holdBtn.disabled = false;
});

// 
'use strict';

const randomNumber = Math.floor(Math.random() * 20) + 1;
let score = 5;
let highscore = Number(localStorage.getItem('highscore') || 0);

btnagain.onclick = function () {
  location.reload();
};

document.getElementById('highscore').textContent = highscore;

function message(message) {
  document.getElementById('message').textContent = message;
  score--;
  document.getElementById('score').textContent = score;
}

function lost() {
  document.getElementById('body').style.backgroundColor = 'red';
  document.getElementById('message').textContent = 'You lost 😒';
  document.getElementById('number').textContent = randomNumber;
  btncheck.disabled = true;
}

btncheck.onclick = function () {
  let number = document.getElementById('guess').value;

  if (number == randomNumber) {
    document.getElementById('body').style.backgroundColor = 'green';
    document.getElementById('message').textContent = 'You won 😎';
    document.getElementById('number').textContent = randomNumber;
    btncheck.disabled = true;

    if (score > highscore) {
      highscore = score;
      document.getElementById('highscore').textContent = highscore;
      localStorage.setItem('highscore', highscore);
    }
  } else if (number > 20 || 0 > number) {
    document.getElementById('message').textContent = 'Error ‼️';
    score--;
    document.getElementById('score').textContent = score;
    if (score === 0) {
      lost();
    }
  } else if (number > randomNumber) {
    message('number large 🙄');
    if (score === 0) {
      lost();
    }
  } else if (number < randomNumber) {
    message('number small 🙄');
    if (score === 0) {
      lost();
    }
  }
};

// localStorage.removeItem('highscore');

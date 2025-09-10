const bells = new Audio('./sounds/bell.wav'); 
const startBtn = document.querySelector('.btn-start'); 
const resetBtn = document.querySelector('.btn-reset');
const pauseBtn = document.querySelector('.btn-pause');
const session = document.querySelector('.minutes'); 
const seconds = document.querySelector('.seconds');

let myInterval; 
let state = true;
let paused = false;
let totalSeconds = 0;

const appTimer = () => {
  if (state) {
    state = false;


    if (totalSeconds === 0) {
      const sessionAmount = Number.parseInt(session.textContent);
      const secondAmount = Number.parseInt(seconds.textContent);
      totalSeconds = (sessionAmount * 60) + secondAmount;
    }

    const updateSeconds = () => {
      const minuteDiv = document.querySelector('.minutes');
      const secondDiv = document.querySelector('.seconds');

      totalSeconds--;

      let minutesLeft = Math.floor(totalSeconds / 60);
      let secondsLeft = totalSeconds % 60;

      secondDiv.textContent = secondsLeft < 10 ? '0' + secondsLeft : secondsLeft;
      minuteDiv.textContent = `${minutesLeft}`;

      if (totalSeconds <= 0) {
        bells.play();
        clearInterval(myInterval);
        state = true;
        paused = false;
        totalSeconds = 0;
        pauseBtn.textContent = 'Pause';
      }
    };

    myInterval = setInterval(updateSeconds, 1000);
  } else {
    alert('Session has already started.');
  }
};

function reset() {
  clearInterval(myInterval);
  state = true;
  paused = false;
  totalSeconds = 0;

  const minuteDiv = document.querySelector('.minutes');
  const secondDiv = document.querySelector('.seconds');
  minuteDiv.textContent = "25";
  secondDiv.textContent = "00";
  pauseBtn.textContent = 'Pause';
}

function pause() {
  if (!paused) {
    clearInterval(myInterval);
    paused = true;
    state = true; 
    pauseBtn.textContent = 'Resume';
  } else {
    paused = false;
    pauseBtn.textContent = 'Pause';
    appTimer(); 
  }
}

startBtn.addEventListener('click', appTimer);
resetBtn.addEventListener('click', reset);
pauseBtn.addEventListener('click', pause);

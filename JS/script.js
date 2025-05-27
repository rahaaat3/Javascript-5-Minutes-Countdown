let timeLeft = 5 * 60; // 5 minutes in seconds
const timerEl = document.getElementById('timer');

function updateTimer() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerEl.textContent = 
    `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  if (timeLeft > 0) {
    timeLeft--;
  } else {
    clearInterval(timerInterval);
    timerEl.textContent = "TIME'S UP!";
  }
}

updateTimer(); // initial display
const timerInterval = setInterval(updateTimer, 1000);

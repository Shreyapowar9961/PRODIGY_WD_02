let startTime, updatedTime, difference, timerInterval;
let running = false;
let display = document.getElementById("display");
let laps = document.getElementById("laps");

function formatTime(ms) {
  let date = new Date(ms);
  let minutes = String(date.getUTCMinutes()).padStart(2, '0');
  let seconds = String(date.getUTCSeconds()).padStart(2, '0');
  let milliseconds = String(Math.floor(date.getUTCMilliseconds() / 10)).padStart(2, '0');
  return `${minutes}:${seconds}.${milliseconds}`;
}

function updateDisplay() {
  updatedTime = Date.now();
  difference = updatedTime - startTime;
  display.textContent = formatTime(difference);
}

document.getElementById("startBtn").onclick = function () {
  if (!running) {
    startTime = Date.now() - (difference || 0);
    timerInterval = setInterval(updateDisplay, 10);
    running = true;
  }
};

document.getElementById("pauseBtn").onclick = function () {
  if (running) {
    clearInterval(timerInterval);
    running = false;
  }
};

document.getElementById("resetBtn").onclick = function () {
  clearInterval(timerInterval);
  running = false;
  difference = 0;
  display.textContent = "00:00:00.00";
  laps.innerHTML = "";
};

document.getElementById("lapBtn").onclick = function () {
  if (running) {
    let li = document.createElement("li");
    li.textContent = `Lap ${laps.children.length + 1} - ${formatTime(difference)}`;
    laps.appendChild(li);
  }
};

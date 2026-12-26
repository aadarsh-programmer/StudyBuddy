// Timer elements
const timerDisplay = document.getElementById("timer");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

// Timer settings
let timeLeft = 25 * 60;
let timerInterval = null;

// Display timer
function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

// Start timer
function startTimer() {
    if (timerInterval !== null) return;

    timerInterval = setInterval(function () {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimer();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            alert("Focus session completed!");
        }
    }, 1000);
}

// Pause timer
function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

// Reset timer
function resetTimer() {
    pauseTimer();
    timeLeft = 25 * 60;
    updateTimer();
}

// Button events
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

// Initial display
updateTimer();

const customTime = document.getElementById("customTime");
const setTimeBtn = document.getElementById("setTimeBtn");

setTimeBtn.addEventListener("click", function () {
    const minutes = Number(customTime.value);

    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 1440) {
        alert("Enter a time between 1 and 1440 minutes!");
        return;
    }

    pauseTimer();

    timeLeft = minutes * 60;
    updateTimer();
});
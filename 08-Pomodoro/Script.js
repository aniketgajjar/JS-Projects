const startEI = document.getElementById("start");
const stopEI = document.getElementById("stop");
const resetEI = document.getElementById("reset");
const timerEI = document.getElementById("timer");

let interval;
let timeLeft = 1500;

function updateTimer() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    let formattedTime = `${minutes.toString().padStart(2, "0")}:${seconds
        .toString()
        .padStart(2, "0")}`;

    timerEI.innerHTML = formattedTime;
}

function startTimer() {
    interval = setInterval(() => {
        timeLeft--;
        updateTimer();
        if(timeLeft === 0) {
            clearInterval(interval);
            alert("Time's Up");
            timeLeft = 1500;
            updateTimer();
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(interval);
}

function resetTimer() {
    clearInterval(interval);
    timeLeft = 1500;
    updateTimer();
}

startEI.addEventListener("click", startTimer);
stopEI.addEventListener("click", stopTimer);
resetEI.addEventListener("click", resetTimer);


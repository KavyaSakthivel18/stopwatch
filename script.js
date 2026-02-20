let startTime, intervalId;
let elapsed = 0;
let laps = [];
let isRunning = false;

const display = document.querySelector('.display');
const startStopBtn = document.getElementById('startStop');
const lapResetBtn = document.getElementById('lapReset');
const lapsContainer = document.querySelector('.laps');

function formatTime(ms) {
    let totalSeconds = Math.floor(ms / 1000);
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;
    let centiseconds = Math.floor((ms % 1000) / 10);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(centiseconds).padStart(2, '0')}`;
}

function updateDisplay() {
    display.textContent = formatTime(Date.now() - startTime + elapsed);
}

startStopBtn.addEventListener('click', () => {
    if (isRunning) {
        clearInterval(intervalId);
        elapsed += Date.now() - startTime;
        startStopBtn.textContent = 'Start';
        lapResetBtn.textContent = 'Reset';
    } else {
        startTime = Date.now();
        intervalId = setInterval(updateDisplay, 10);
        startStopBtn.textContent = 'Stop';
        lapResetBtn.textContent = 'Lap';
    }
    isRunning = !isRunning;
});

lapResetBtn.addEventListener('click', () => {
    if (isRunning) {
        // Record lap
        const lapTime = Date.now() - startTime + elapsed;
        laps.push(lapTime);
        const li = document.createElement('li');
        li.textContent = `Lap ${laps.length}: ${formatTime(lapTime)}`;
        lapsContainer.prepend(li); // Show newest lap on top
    } else {
        // Reset
        clearInterval(intervalId);
        elapsed = 0;
        laps = [];
        display.textContent = '00:00:00';
        lapsContainer.innerHTML = '';
        lapResetBtn.textContent = 'Lap';
    }
});

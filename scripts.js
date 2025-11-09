const cycleDuration = 30000; // 30 seconds per cycle
const greenDuration = 10000; // 10 sec green
const yellowDuration = 3000; // 3 sec yellow
const redDuration = cycleDuration - greenDuration - yellowDuration; // 17 sec red for opposite

const signals = {
  north: document.querySelector("#north-signal"),
  east: document.querySelector("#east-signal"),
  south: document.querySelector("#south-signal"),
  west: document.querySelector("#west-signal"),
};

const statusEl = document.getElementById("status");
const startBtn = document.getElementById("start-btn");

let currentPhase = 0; // 0: NS green, 1: EW green
let intervalId;

function setSignal(signal, color) {
  ["red", "yellow", "green"].forEach(c => {
    const light = signal.querySelector(`.light.${c}`);
    if (c === color) {
      light.classList.add("active");
    } else {
      light.classList.remove("active");
    }
  });
}

function updateSignals() {
  if (currentPhase === 0) {
    // North-South green
    setSignal(signals.north, "green");
    setSignal(signals.south, "green");
    setSignal(signals.east, "red");
    setSignal(signals.west, "red");

    statusEl.textContent = "North-South Green, East-West Red";

    setTimeout(() => {
      setSignal(signals.north, "yellow");
      setSignal(signals.south, "yellow");
      statusEl.textContent =
        "North-South Yellow, prepare to switch signals";
    }, greenDuration);

    setTimeout(() => {
      currentPhase = 1;
      updateSignals();
    }, greenDuration + yellowDuration);
  } else {
    // East-West green
    setSignal(signals.east, "green");
    setSignal(signals.west, "green");
    setSignal(signals.north, "red");
    setSignal(signals.south, "red");

    statusEl.textContent = "East-West Green, North-South Red";

    setTimeout(() => {
      setSignal(signals.east, "yellow");
      setSignal(signals.west, "yellow");
      statusEl.textContent =
        "East-West Yellow, prepare to switch signals";
    }, greenDuration);

    setTimeout(() => {
      currentPhase = 0;
      updateSignals();
    }, greenDuration + yellowDuration);
  }
}

function startSimulation() {
  if (intervalId) clearInterval(intervalId);
  updateSignals();
  statusEl.textContent += " (Simulation running)";
}

startBtn.addEventListener("click", startSimulation);

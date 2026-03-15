const STORAGE_KEY = "housieGameState";

const numberBoard = document.getElementById("numberBoard");
const currentNumber = document.getElementById("currentNumber");
const statusMessage = document.getElementById("statusMessage");
const countInfo = document.getElementById("countInfo");
const generateBtn = document.getElementById("generateBtn");
const resetBtn = document.getElementById("resetBtn");

let remainingNumbers = [];
let generatedNumbers = [];
let latestNumber = null;

function getDefaultState() {
  return {
    remainingNumbers: Array.from({ length: 90 }, (_, i) => i + 1),
    generatedNumbers: [],
    latestNumber: null
  };
}

function saveState() {
  const state = { remainingNumbers, generatedNumbers, latestNumber };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return getDefaultState();

  try {
    const parsed = JSON.parse(raw);
    if (
      Array.isArray(parsed.remainingNumbers) &&
      Array.isArray(parsed.generatedNumbers)
    ) {
      return {
        remainingNumbers: parsed.remainingNumbers,
        generatedNumbers: parsed.generatedNumbers,
        latestNumber: parsed.latestNumber
      };
    }
  } catch (error) {}

  return getDefaultState();
}

function renderBoard() {
  numberBoard.innerHTML = "";

  for (let number = 1; number <= 90; number += 1) {
    const cell = document.createElement("div");
    cell.className = "number-cell";
    cell.textContent = number;

    if (generatedNumbers.includes(number)) {
      cell.classList.add("called");
    }

    if (latestNumber === number) {
      cell.classList.add("latest");
    }

    numberBoard.appendChild(cell);
  }
}

function updateTopInfo() {
  currentNumber.textContent = latestNumber ?? "--";
  countInfo.textContent = `${generatedNumbers.length} / 90 called`;

  if (generatedNumbers.length === 0) {
    statusMessage.textContent = "Tap Generate to start.";
  } else if (generatedNumbers.length === 90) {
    statusMessage.textContent = `Number ${latestNumber} was the final number.`;
  } else {
    statusMessage.textContent = `Latest generated number is ${latestNumber}.`;
  }

  generateBtn.disabled = generatedNumbers.length === 90;
}

function speakNumber(number) {
  if (!("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(`   ${number}`);
  utterance.lang = "en-US";
  utterance.rate = 0.85;
  utterance.pitch = 1;
  utterance.volume = 1;
  window.speechSynthesis.speak(utterance);
}

function syncUI() {
  renderBoard();
  updateTopInfo();
  saveState();
}

function generateNumber() {
  if (remainingNumbers.length === 0) return;

  const randomIndex = Math.floor(Math.random() * remainingNumbers.length);
  const selectedNumber = remainingNumbers.splice(randomIndex, 1)[0];

  generatedNumbers.push(selectedNumber);
  latestNumber = selectedNumber;

  syncUI();
  speakNumber(selectedNumber);
}

function resetGame() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  const fresh = getDefaultState();
  remainingNumbers = fresh.remainingNumbers;
  generatedNumbers = fresh.generatedNumbers;
  latestNumber = fresh.latestNumber;
  syncUI();
}

function initializeGame() {
  const saved = loadState();
  remainingNumbers = saved.remainingNumbers;
  generatedNumbers = saved.generatedNumbers;
  latestNumber = saved.latestNumber;
  syncUI();
}

generateBtn.addEventListener("click", generateNumber);
resetBtn.addEventListener("click", resetGame);

initializeGame();

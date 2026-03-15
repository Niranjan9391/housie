const STORAGE_KEY = "housieGameState";

const historyList = document.getElementById("historyList");
const historyCount = document.getElementById("historyCount");

function loadHistory() {
  const raw = localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed.generatedNumbers) ? parsed.generatedNumbers : [];
  } catch (error) {
    return [];
  }
}

function renderHistory() {
  const generatedNumbers = loadHistory();
  historyCount.textContent = `${generatedNumbers.length} number${generatedNumbers.length === 1 ? "" : "s"}`;
  historyList.innerHTML = "";

  if (generatedNumbers.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-history";
    empty.textContent = "No numbers generated yet.";
    historyList.appendChild(empty);
    return;
  }

  [...generatedNumbers].reverse().forEach((number) => {
    const item = document.createElement("div");
    item.className = "history-item";
    item.textContent = number;
    historyList.appendChild(item);
  });
}

renderHistory();

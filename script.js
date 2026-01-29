const menu = document.getElementById("menu");
const typingScreen = document.getElementById("typingScreen");
const countdownEl = document.getElementById("countdown");
const textEl = document.getElementById("textToType");
const input = document.getElementById("typingInput");
const statsEl = document.getElementById("stats");

let currentText = "";
let mode = "";
let startTime = null;

const sentences = [
  "Learning to type fast improves productivity",
  "Practice makes progress not perfection",
  "Typing is a skill anyone can master",
  "Consistency builds real typing skill"
];

function startMode(selectedMode) {
  mode = selectedMode;
  menu.style.display = "none";
  typingScreen.style.display = "block";
  input.value = "";
  statsEl.innerHTML = "";
  input.disabled = true;
  startCountdown(3);
}

function startCountdown(n) {
  countdownEl.textContent = n > 0 ? n : "GO!";
  if (n > 0) {
    setTimeout(() => startCountdown(n - 1), 1000);
  } else {
    setTimeout(startTyping, 600);
  }
}

function startTyping() {
  countdownEl.textContent = "";
  input.disabled = false;
  input.focus();
  startTime = new Date();

  if (mode === "race" || mode === "practice") {
    currentText = sentences[Math.floor(Math.random() * sentences.length)];
  }
  if (mode === "words") {
    currentText = "speed ".repeat(12).trim();
  }
  if (mode === "numbers") {
    currentText = "12345 ".repeat(10).trim();
  }

  renderText();
}

function renderText() {
  textEl.innerHTML = "";
  currentText.split("").forEach(char => {
    const span = document.createElement("span");
    span.textContent = char;
    textEl.appendChild(span);
  });
}

input.addEventListener("input", () => {
  const spans = textEl.querySelectorAll("span");
  const typed = input.value.split("");

  let correctCount = 0;

  spans.forEach((span, i) => {
    if (!typed[i]) {
      span.className = "";
    } else if (typed[i] === span.textContent) {
      span.className = "correct";
      correctCount++;
    } else {
      span.className = "wrong";
    }
  });

  if (typed.length === spans.length) {
    finishTyping(correctCount, spans.length);
  }
});

function finishTyping(correct, total) {
  input.disabled = true;

  const endTime = new Date();
  const timeTaken = (endTime - startTime) / 1000; // seconds
  const minutes = timeTaken / 60;

  const words = total / 5;
  const wpm = Math.round(words / minutes);
  const accuracy = Math.round((correct / total) * 100);

  statsEl.innerHTML = `
    <h2>Results</h2>
    <p><strong>WPM:</strong> ${wpm}</p>
    <p><strong>Accuracy:</strong> ${accuracy}%</p>
    <p><strong>Time:</strong> ${timeTaken.toFixed(1)}s</p>
  `;
}

function resetText() {
  input.value = "";
  statsEl.innerHTML = "";
  startTyping();
}

function backToMenu() {
  typingScreen.style.display = "none";
  menu.style.display = "block";
}

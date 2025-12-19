const startBtn = document.getElementById("startBtn");
const message = document.getElementById("message");
const result = document.getElementById("result");

let startTime;
let timeoutId;
let waitingForClick = false;

startBtn.addEventListener("click", startTest);

function startTest() {
  startBtn.disabled = true;
  result.textContent = "";
  message.textContent = "Wait...";

  const randomDelay = Math.floor(Math.random() * 4000) + 2000; // 2–6 sec

  timeoutId = setTimeout(showClickNow, randomDelay);
}

function showClickNow() {
  message.textContent = "CLICK NOW!";
  message.style.color = "#00e676";
  startTime = Date.now();
  waitingForClick = true;

  document.body.addEventListener("click", recordReaction);
}

function recordReaction() {
  if (!waitingForClick) return;

  const reactionTime = Date.now() - startTime;
  waitingForClick = false;

  document.body.removeEventListener("click", recordReaction);
  message.style.color = "#fff";

  showResult(reactionTime);
  startBtn.disabled = false;
}

function showResult(time) {
  message.textContent = `Reaction Time: ${time} ms`;

  if (time < 250) {
    result.textContent = "🟢 Very fast – Calm & confident!";
  } else if (time < 450) {
    result.textContent = "🟡 Normal – Thinking before acting.";
  } else {
    result.textContent = "🔴 Slow – Overthinking detected 😄";
  }
}

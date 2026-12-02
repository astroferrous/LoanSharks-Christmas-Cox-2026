const reveal = document.querySelector("dialog");
const doorButtons = document.querySelectorAll("#doors button[data-day]");
const guessForm = document.querySelector("#guess-form");
const guess = document.querySelector("#guess");
const result = document.querySelector("#guess-result");
const fireworks = document.querySelector("#fireworks");
const sprite = new Image();
sprite.src = "./assets/images/level-up-fireworks.png";
let activeDay;
let animation;
let midnightTimer;

// Frames extracted from the OSRS Wiki's Skills_level-up.gif (game art © Jagex).
function clearFireworks() {
  cancelAnimationFrame(animation);
  fireworks.getContext("2d").clearRect(0, 0, fireworks.width, fireworks.height);
}

function celebrate() {
  clearFireworks();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = fireworks.getContext("2d");
  let start;
  function draw(now) {
    if (!sprite.complete) {
      animation = requestAnimationFrame(draw);
      return;
    }
    if (!sprite.naturalWidth) return;
    start ??= now;
    const frame = Math.floor((now - start) / 30);
    ctx.clearRect(0, 0, 180, 159);
    if (frame >= 52) return;
    ctx.drawImage(sprite, (frame % 8) * 180, Math.floor(frame / 8) * 159,
      180, 159, 0, 0, 180, 159);
    animation = requestAnimationFrame(draw);
  }
  animation = requestAnimationFrame(draw);
}

function normalizeAnswer(value) {
  return value.toLowerCase().trim().replace(/^(the|a|an)\s+/, "").replace(/[^a-z0-9]/g, "");
}

guessForm.addEventListener("submit", event => {
  event.preventDefault();
  const answer = normalizeAnswer(guess.value);
  const correct = RIDDLE_ANSWERS[activeDay]?.some(alias => normalizeAnswer(alias) === answer);
  result.textContent = correct ? "Correct! Riddle solved." : "Try another answer.";
  if (correct) celebrate();
  else {
    clearFireworks();
    guess.select();
  }
});
reveal.addEventListener("close", clearFireworks);

function updateLabel(button, day) {
  const state = button.disabled ? "locked" : button.classList.contains("seen") ? "open again" : "open door";
  button.setAttribute("aria-label", "December " + day + ", " + state);
}

for (const button of doorButtons) {
  const day = Number(button.dataset.day);
  const key = "loansharks-coxmas-2026-riddle-opened-" + day;
  try { button.classList.toggle("seen", localStorage.getItem(key) === "1"); } catch {}
  button.addEventListener("click", () => {
    document.querySelector("#date").textContent = "December " + day;
    document.querySelector("#message").textContent = RIDDLES[day];
    activeDay = day;
    guessForm.reset();
    result.textContent = "";
    guessForm.hidden = !RIDDLE_ANSWERS[day]?.length;
    clearFireworks();
    reveal.showModal();
    button.classList.add("seen");
    updateLabel(button, day);
    try { localStorage.setItem(key, "1"); } catch {}
  });
}

function updateDoors() {
  const now = new Date();
  let openCount = 0;
  let scheduledCount = 0;
  doorButtons.forEach(button => {
    const day = Number(button.dataset.day);
    const hasClue = Boolean(RIDDLES[day]?.trim());
    if (hasClue) scheduledCount++;
    button.disabled = !hasClue || now < new Date(2026, 11, day);
    if (!button.disabled) openCount++;
    updateLabel(button, day);
  });
  document.querySelector("#status").textContent = openCount
    ? openCount + " of " + scheduledCount + " riddles available"
    : "All doors are locked · First reveal December 1";

  clearTimeout(midnightTimer);
  if (openCount < scheduledCount) {
    const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    midnightTimer = setTimeout(updateDoors, nextMidnight - now);
  }
}

updateDoors();
window.addEventListener("pageshow", updateDoors);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) updateDoors();
});

const doors = document.querySelector("#doors");
const reveal = document.querySelector("dialog");
const doorButtons = [];
let midnightTimer;

for (const name of ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]) {
  const label = document.createElement("span");
  label.className = "weekday";
  label.textContent = name;
  doors.append(label);
}

function updateLabel(button, day) {
  const state = button.disabled ? "locked" : button.classList.contains("seen") ? "open again" : "open door";
  button.setAttribute("aria-label", "December " + day + ", " + state);
}

for (let day = 1; day <= 31; day++) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "door";
  button.textContent = day;
  const key = "loansharks-coxmas-2026-riddle-opened-" + day;
  try { button.classList.toggle("seen", localStorage.getItem(key) === "1"); } catch {}
  button.addEventListener("click", () => {
    document.querySelector("#date").textContent = "December " + day;
    document.querySelector("#message").textContent = RIDDLES[day];
    reveal.showModal();
    button.classList.add("seen");
    updateLabel(button, day);
    try { localStorage.setItem(key, "1"); } catch {}
  });
  doors.append(button);
  doorButtons.push(button);
}

function updateDoors() {
  const now = new Date();
  let openCount = 0;
  let scheduledCount = 0;
  doorButtons.forEach((button, index) => {
    const day = index + 1;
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

const CARD_GATE = {
  passwordHash: "5bca1b97"
};

const form = document.querySelector("#unlock-form");
const gate = document.querySelector("#password-gate");
const card = document.querySelector("#qixi-card");
const passwordInput = document.querySelector("#password");
const gateStatus = document.querySelector("#gate-status");
const unlockButton = document.querySelector("#unlock-button");

function hashPassword(value) {
  let hash = 0x811c9dc5;
  const bytes = new TextEncoder().encode(value.trim());
  for (const byte of bytes) {
    hash ^= byte;
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function showCard() {
  gate.classList.add("gate--leaving");
  gateStatus.textContent = "♡";

  window.setTimeout(() => {
    gate.hidden = true;
    card.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-unlocked");
    card.querySelector("h1").focus({ preventScroll: true });
  }, 680);
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  unlockButton.classList.remove("button--pressed");
  void unlockButton.offsetWidth;
  unlockButton.classList.add("button--pressed");

  if (hashPassword(passwordInput.value) === CARD_GATE.passwordHash) {
    passwordInput.setAttribute("aria-invalid", "false");
    showCard();
    return;
  }

  passwordInput.setAttribute("aria-invalid", "true");
  gateStatus.textContent = gateStatus.dataset.hint || "Not quite. Try again, love.";
  gate.querySelector(".gate-patch").classList.remove("gate-patch--nope");
  void gate.offsetWidth;
  gate.querySelector(".gate-patch").classList.add("gate-patch--nope");
  passwordInput.select();
});

const relationshipTracker = document.querySelector("[data-start-date]");
const dayCount = relationshipTracker?.querySelector("[data-day-count]");

if (relationshipTracker && dayCount) {
  const [year, month, day] = relationshipTracker.dataset.startDate.split("-").map(Number);
  const today = new Date();
  const startKey = Date.UTC(year, month - 1, day);
  const todayKey = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const daysTogether = Math.floor((todayKey - startKey) / 86400000) + 1;

  if (Number.isFinite(daysTogether) && daysTogether > 0) {
    dayCount.textContent = `· day ${daysTogether}`;
  }
}

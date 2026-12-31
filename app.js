const cards = [...document.querySelectorAll(".game-card")];
const featuredTitle = document.querySelector("#featured-title");
const featuredTag = document.querySelector("#featured-tag");
const featuredDescription = document.querySelector("#featured-description");
const dialog = document.querySelector("#game-dialog");
const toast = document.querySelector("#toast");
let selectedIndex = 0;
let toastTimer;

function selectGame(index) {
  selectedIndex = (index + cards.length) % cards.length;
  const card = cards[selectedIndex];
  cards.forEach((item, i) => item.classList.toggle("selected", i === selectedIndex));
  featuredTitle.textContent = card.dataset.game;
  featuredTag.textContent = card.dataset.tag;
  featuredDescription.textContent = card.dataset.description;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2200);
}

cards.forEach((card, index) => card.addEventListener("click", () => selectGame(index)));

document.querySelector("#play-button").addEventListener("click", () => {
  const current = cards[selectedIndex];
  document.querySelector("#dialog-title").textContent = current.dataset.game;
  document.querySelector("#dialog-copy").textContent = current.dataset.description;
  dialog.showModal();
});

document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
document.querySelector("#dialog-done").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

document.querySelector("#options-button").addEventListener("click", () => {
  showToast(`${cards[selectedIndex].dataset.game} · Game options`);
});

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("active", item === button));
    const section = button.dataset.section;
    document.querySelector("#shelf-title").textContent = section === "Games" ? "Your games" : section;
    document.querySelector("#welcome-copy").textContent = section === "Games"
      ? "What are you playing today?"
      : `Explore your ${section.toLowerCase()} experience.`;
    showToast(`${section} selected`);
  });
});

document.querySelector("#see-all").addEventListener("click", () => {
  showToast("You’re viewing all recently played games");
});

const powerScreen = document.querySelector("#power-screen");
document.querySelector("#power-button").addEventListener("click", () => {
  powerScreen.classList.remove("hidden");
  powerScreen.querySelector("#turn-on").focus();
});
document.querySelector("#turn-on").addEventListener("click", () => {
  powerScreen.classList.add("hidden");
  document.querySelector("#power-button").focus();
});

const controlsDialog = document.createElement("dialog");
controlsDialog.className = "modal";
controlsDialog.innerHTML = document.querySelector("#controls-template").textContent;
document.body.append(controlsDialog);
document.querySelector("#controller-button").addEventListener("click", () => controlsDialog.showModal());
controlsDialog.querySelector("[data-close]").addEventListener("click", () => controlsDialog.close());
controlsDialog.addEventListener("click", (event) => {
  if (event.target === controlsDialog) controlsDialog.close();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") selectGame(selectedIndex + 1);
  if (event.key === "ArrowLeft") selectGame(selectedIndex - 1);
  if (event.key === "Escape" && powerScreen.classList.contains("hidden")) dialog.close();
  if (event.key.toLowerCase() === "x" && !dialog.open && !controlsDialog.open) {
    document.querySelector("#play-button").click();
  }
});

function updateClock() {
  const now = new Date();
  document.querySelector("#clock-time").textContent = now.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}
updateClock();
setInterval(updateClock, 30_000);

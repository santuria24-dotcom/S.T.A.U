// Grab elements from index.html
const statusText = document.getElementById("statusText");
const deskScene = document.getElementById("deskScene");
const leftDrawer = document.getElementById("leftDrawer");
const rightDrawer = document.getElementById("rightDrawer");
const toggleAllBtn = document.getElementById("toggleAllBtn");
const themeBtn = document.getElementById("themeBtn");
const resetBtn = document.getElementById("resetBtn");
const lamp = document.getElementById("lamp");
const screen = document.getElementById("screen");
const mug = document.getElementById("mug");
const coffeeLevel = document.getElementById("coffeeLevel");
const steam = document.getElementById("steam");
const stickyNote = document.getElementById("stickyNote");
const stickyText = document.getElementById("stickyText");
const keyboard = document.getElementById("keyboard");
const swatches = document.querySelectorAll(".swatch");

// Notebook modal elements
const notebookModal = document.getElementById("notebookModal");
const openNotebookBtn = document.getElementById("openNotebookBtn");
const closeNotebookBtn = document.getElementById("closeNotebookBtn");
const notebookArea = document.getElementById("notebookArea");
const clearNotesBtn = document.getElementById("clearNotesBtn");

// Helper to update the status message at the top
function updateStatus(message) {
  statusText.textContent = message;
}

// 1. DRAWERS: Open / Close individually
function toggleDrawer(drawer, name) {
  const isOpen = drawer.classList.toggle("open");
  drawer.setAttribute("aria-expanded", String(isOpen));
  updateStatus(`${name} ${isOpen ? "opened" : "closed"}.`);
  syncToggleAllButton();
}

function syncToggleAllButton() {
  const bothOpen =
    leftDrawer.classList.contains("open") &&
    rightDrawer.classList.contains("open");
  toggleAllBtn.textContent = bothOpen ? "Close All Drawers" : "Open All Drawers";
}

leftDrawer.addEventListener("click", () => toggleDrawer(leftDrawer, "Left drawer"));
rightDrawer.addEventListener("click", () => toggleDrawer(rightDrawer, "Right drawer"));

// Open / Close All button
toggleAllBtn.addEventListener("click", () => {
  const bothOpen =
    leftDrawer.classList.contains("open") &&
    rightDrawer.classList.contains("open");

  leftDrawer.classList.toggle("open", !bothOpen);
  rightDrawer.classList.toggle("open", !bothOpen);
  leftDrawer.setAttribute("aria-expanded", String(!bothOpen));
  rightDrawer.setAttribute("aria-expanded", String(!bothOpen));
  syncToggleAllButton();
  updateStatus(!bothOpen ? "Both drawers opened!" : "Both drawers closed.");
});

// Items inside drawers
document.querySelectorAll(".drawer-item[data-msg]").forEach((btn) => {
  btn.addEventListener("click", () => {
    updateStatus(btn.dataset.msg);
  });
});

// 2. DESK LAMP: Toggle light
lamp.addEventListener("click", () => {
  const isOn = lamp.classList.toggle("on");
  updateStatus(isOn ? "Desk lamp turned ON." : "Desk lamp turned OFF.");
});

// 3. MONITOR: Wake / Sleep
screen.addEventListener("click", () => {
  const isOff = screen.classList.toggle("off");
  updateStatus(isOff ? "Monitor put to sleep." : "Monitor woken up.");
});

// 4. KEYBOARD: Fun click response
const phrases = ["Click clack click!", "Typing some JavaScript...", "Hello World!"];
let phraseIndex = 0;
keyboard.addEventListener("click", () => {
  updateStatus(phrases[phraseIndex]);
  phraseIndex = (phraseIndex + 1) % phrases.length;
});

// 5. COFFEE MUG: Drink / Refill
let coffeeAmount = 75;
mug.addEventListener("click", () => {
  if (coffeeAmount > 0) {
    coffeeAmount -= 25;
    coffeeLevel.style.height = `${coffeeAmount}%`;
    steam.style.opacity = coffeeAmount > 0 ? "0.7" : "0";
    updateStatus(coffeeAmount > 0 ? "Took a sip of coffee." : "Mug is empty! Click again to refill.");
  } else {
    coffeeAmount = 75;
    coffeeLevel.style.height = `${coffeeAmount}%`;
    steam.style.opacity = "0.7";
    updateStatus("Refilled the coffee mug!");
  }
});

// 6. STICKY NOTE: Cycle reminders
const reminders = [
  "Check drawers!",
  "Turn on the lamp",
  "Drink water",
  "Keep coding!"
];
let reminderIndex = 0;
stickyNote.addEventListener("click", () => {
  reminderIndex = (reminderIndex + 1) % reminders.length;
  stickyText.textContent = reminders[reminderIndex];
  updateStatus(`Sticky note updated: "${reminders[reminderIndex]}"`);
});

// 7. WOOD FINISH PICKER
swatches.forEach((swatch) => {
  swatch.addEventListener("click", () => {
    const finish = swatch.dataset.finish;
    deskScene.setAttribute("data-finish", finish);
    swatches.forEach((s) => s.classList.remove("active"));
    swatch.classList.add("active");
    updateStatus(`Switched table finish to ${finish}.`);
  });
});

// 8. NIGHT MODE
themeBtn.addEventListener("click", () => {
  const isNight = document.body.classList.toggle("night");
  themeBtn.textContent = isNight ? "Day Mode" : "Night Mode";
  updateStatus(isNight ? "Night mode enabled. Try turning on the lamp!" : "Day mode enabled.");
});

// 9. NOTEBOOK MODAL (saves notes in localStorage)
const STORAGE_KEY = "stau_desk_notes";
notebookArea.value = localStorage.getItem(STORAGE_KEY) || "";

openNotebookBtn.addEventListener("click", () => {
  notebookModal.classList.remove("hidden");
  updateStatus("Opened your notebook.");
});

closeNotebookBtn.addEventListener("click", () => {
  notebookModal.classList.add("hidden");
  updateStatus("Closed your notebook.");
});

notebookArea.addEventListener("input", () => {
  localStorage.setItem(STORAGE_KEY, notebookArea.value);
});

clearNotesBtn.addEventListener("click", () => {
  notebookArea.value = "";
  localStorage.removeItem(STORAGE_KEY);
});

// 10. RESET BUTTON
resetBtn.addEventListener("click", () => {
  leftDrawer.classList.remove("open");
  rightDrawer.classList.remove("open");
  lamp.classList.remove("on");
  screen.classList.remove("off");
  coffeeAmount = 75;
  coffeeLevel.style.height = "75%";
  steam.style.opacity = "0.7";
  reminderIndex = 0;
  stickyText.textContent = reminders[0];
  deskScene.setAttribute("data-finish", "oak");
  swatches.forEach((s) => s.classList.toggle("active", s.dataset.finish === "oak"));
  syncToggleAllButton();
  updateStatus("Table reset to default.");
});
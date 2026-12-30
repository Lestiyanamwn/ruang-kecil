const screens = ["home", "notes", "passwords", "categories", "export"];
let currentIndex = 0;
const paper = document.getElementById("paper");
const flipSheet = document.getElementById("flipSheet");
const pageCount = document.getElementById("pageCount");
const prevButton = document.getElementById("prevPage");
const nextButton = document.getElementById("nextPage");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function renderPage(index, direction = "next") {
  currentIndex = Math.max(0, Math.min(screens.length - 1, index));
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.toggle("active", screen.dataset.screen === screens[currentIndex]);
  });
  pageCount.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(screens.length).padStart(2, "0")}`;
  prevButton.disabled = currentIndex === 0;
  nextButton.disabled = currentIndex === screens.length - 1;

  flipSheet.classList.remove("flip");
  void flipSheet.offsetWidth;
  flipSheet.style.transformOrigin = direction === "next" ? "top center" : "bottom center";
  flipSheet.classList.add("flip");
}

function goToScreen(name) {
  const index = screens.indexOf(name);
  if (index !== -1) renderPage(index, index >= currentIndex ? "next" : "prev");
}

document.addEventListener("click", (event) => {
  const goButton = event.target.closest("[data-go]");
  if (goButton) goToScreen(goButton.dataset.go);

  const demoButton = event.target.closest("[data-demo]");
  if (demoButton) showToast("Fitur membuat catatan akan hadir pada tahap berikutnya ♡");
});

prevButton.addEventListener("click", () => renderPage(currentIndex - 1, "prev"));
nextButton.addEventListener("click", () => renderPage(currentIndex + 1, "next"));

// Swipe gesture sederhana untuk berpindah lembar di layar sentuh.
let touchStartY = null;
paper.addEventListener("touchstart", (event) => {
  touchStartY = event.changedTouches[0].clientY;
}, { passive: true });
paper.addEventListener("touchend", (event) => {
  if (touchStartY === null) return;
  const deltaY = event.changedTouches[0].clientY - touchStartY;
  if (Math.abs(deltaY) > 65) {
    if (deltaY < 0) renderPage(currentIndex + 1, "next");
    else renderPage(currentIndex - 1, "prev");
  }
  touchStartY = null;
}, { passive: true });

renderPage(0);

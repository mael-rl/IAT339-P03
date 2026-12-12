// hover / tap / tab a floating word ** "currently" line changes
// move off or tap somewhere else ** back to default

const words = document.querySelectorAll(".hero-word");
const current = document.querySelector("#current");
const defaultText = current.textContent; // whatever's in the html
const video = document.querySelector("#hero-video");

function showDoing(event) {
  current.textContent = event.currentTarget.dataset.doing;
  video.src = event.currentTarget.dataset.video;
}

function showDefault() {
  current.textContent = defaultText;
  video.src = "videos/default.mp4";
}

words.forEach(function (word) {
  word.addEventListener("mouseenter", showDoing); // mouse on
  word.addEventListener("mouseleave", showDefault); // mouse off
  word.addEventListener("focus", showDoing); // tab on
  word.addEventListener("blur", showDefault); // tab off
  word.addEventListener("click", showDoing); // phones
});

// click anywhere that isnt a word ** back to default
document.addEventListener("click", function (event) {
  if (!event.target.closest(".hero-word")) {
    showDefault();
  }
});

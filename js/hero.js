// hover / tap / tab a floating word ** "currently" line changes
// move off or tap somewhere else ** back to default

const words = document.querySelectorAll(".hero-word");
const current = document.querySelector("#current");
const defaultText = current.textContent; // whatever's in the html
const video = document.querySelector("#hero-video");

function showDoing(event) {
  const word = event.currentTarget;
  current.textContent = word.dataset.doing;

  if (word.dataset.image) {
    // no video for this one ** stop the video and show a picture instead
    video.removeAttribute("src");
    video.load();
    video.poster = word.dataset.image;
  } else {
    video.poster = "";
    video.src = word.dataset.video;
  }

  // data-fit="contain" ** show the whole video (keeps vertical ones vertical)
  if (word.dataset.fit) {
    video.style.objectFit = word.dataset.fit;
  } else {
    video.style.objectFit = "";
  }
}

function showDefault() {
  current.textContent = defaultText;
  // no hover ** no video, just the plain background
  video.poster = "";
  video.style.objectFit = "";
  video.removeAttribute("src");
  video.load();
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

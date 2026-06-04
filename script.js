// Surprise message
document.getElementById("surpriseBtn").addEventListener("click", () => {
  document.getElementById("hiddenMessage").style.display = "block";
});

// Floating hearts
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 20 + "px";
  document.getElementById("hearts").appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 800);

// Background music toggle
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    musicBtn.innerText = "Pause Music 🎶";
  } else {
    music.pause();
    musicBtn.innerText = "Play Music 🎶";
  }
});

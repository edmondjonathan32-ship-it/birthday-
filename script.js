function showMessage() {
  let song = document.getElementById("birthdaySong");

  song.play();

  let letter = document.getElementById("letter");

  if (letter) {
    letter.style.opacity = "1";
    letter.style.transform = "translateY(0px)";
  }
}
function toggleMusic() {
  let music = document.getElementById("birthdaySong");
  let btn = document.getElementById("musicBtn");

  if (music.paused) {
    music.play();
    btn.innerHTML = "🎵 Pause Music";
  } else {
    music.pause();
    btn.innerHTML = "▶️ Play Music";
  }
}

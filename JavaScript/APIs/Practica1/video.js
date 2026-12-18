const video = document.querySelector("video");
const main = document.querySelector("main");
video.addEventListener("contextmenu", () => {
  const minutos = Math.floor(video.duration / 60);
  const segundos = Math.floor(video.duration % 60);
  main.textContent =
    "Tiempo total: " + `${minutos}:${segundos.toString().padStart(2, "0")}`;
});

video.addEventListener("click", () => {
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
});

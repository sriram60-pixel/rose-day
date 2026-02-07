const music = document.getElementById("music");
const video = document.getElementById("bgVideo");
const btn = document.getElementById("playBtn");

btn.addEventListener("click", () => {
    music.volume = 1;
    music.play();   // starts audio
    video.play();   // ensures video plays

    btn.innerText = "Music Playing 🎶";
});

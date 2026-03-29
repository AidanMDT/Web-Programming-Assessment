function playSound(id) {
    let audio = document.getElementById(id);
    audio.currentTime = 0;
    audio.play();
}
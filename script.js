const audio = document.getElementById('audio-source');
const playBtn = document.getElementById('play-pause');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');

function togglePlay() {
    if (audio.paused) {
        audio.play();
        playBtn.innerText = '⏸';
    } else {
        audio.pause();
        playBtn.innerText = '▶';
    }
}

playBtn.addEventListener('click', togglePlay);

// update the bar as music plays
audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        const percent = (audio.currentTime / audio.duration) * 100;
        progressBar.value = percent;
        
        // calc time
        let curMins = Math.floor(audio.currentTime / 60);
        let curSecs = Math.floor(audio.currentTime % 60);
        let durMins = Math.floor(audio.duration / 60);
        let durSecs = Math.floor(audio.duration % 60);

        // format time display
        currentTimeEl.innerText = `${curMins}:${curSecs < 10 ? '0' + curSecs : curSecs}`;
        durationEl.innerText = `${durMins}:${durSecs < 10 ? '0' + durSecs : durSecs}`;
    }
});

progressBar.addEventListener('input', () => {
    const seekTime = (progressBar.value / 100) * audio.duration;
    audio.currentTime = seekTime;
});

audio.addEventListener('ended', () => {
    playBtn.innerText = '▶';
    progressBar.value = 0;
});
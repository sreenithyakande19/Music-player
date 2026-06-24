const songs = [

{
title:"Song One",
artist:"Artist One",
src:"songs/song1.mp3",
cover:"https://picsum.photos/id/101/300/300"
},

{
title:"Song Two",
artist:"Artist Two",
src:"songs/song2.mp3",
cover:"https://picsum.photos/id/102/300/300"
},

{
title:"Song Three",
artist:"Artist Three",
src:"songs/song3.mp3",
cover:"https://picsum.photos/id/103/300/300"
}

];

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const currentTimeEl =
document.getElementById("current-time");

const durationEl =
document.getElementById("duration");

const playlist =
document.getElementById("playlist");

let currentSong = 0;

function loadSong(index){

    const song = songs[index];

    title.textContent = song.title;

    artist.textContent = song.artist;

    cover.src = song.cover;

    audio.src = song.src;
}

loadSong(currentSong);

function playSong(){

    audio.play();

    playBtn.innerHTML =
    '<i class="fas fa-pause"></i>';
}

function pauseSong(){

    audio.pause();

    playBtn.innerHTML =
    '<i class="fas fa-play"></i>';
}

playBtn.addEventListener("click",()=>{

    if(audio.paused){
        playSong();
    }
    else{
        pauseSong();
    }

});

nextBtn.addEventListener("click",()=>{

    currentSong++;

    if(currentSong >= songs.length){
        currentSong = 0;
    }

    loadSong(currentSong);

    playSong();

});

prevBtn.addEventListener("click",()=>{

    currentSong--;

    if(currentSong < 0){
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);

    playSong();

});

/* Progress Bar */

audio.addEventListener("timeupdate",()=>{

    const progressPercent =
    (audio.currentTime / audio.duration) * 100;

    progress.value = progressPercent || 0;

    currentTimeEl.textContent =
    formatTime(audio.currentTime);

    durationEl.textContent =
    formatTime(audio.duration);

});

progress.addEventListener("input",()=>{

    audio.currentTime =
    (progress.value / 100) *
    audio.duration;

});

function formatTime(time){

    if(isNaN(time)) return "0:00";

    const min =
    Math.floor(time / 60);

    const sec =
    Math.floor(time % 60);

    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
}

/* Volume */

volume.addEventListener("input",()=>{

    audio.volume = volume.value;

});

/* Auto Play Next Song */

audio.addEventListener("ended",()=>{

    nextBtn.click();

});

/* Playlist */

songs.forEach((song,index)=>{

    const li =
    document.createElement("li");

    li.textContent =
    `${song.title} - ${song.artist}`;

    li.addEventListener("click",()=>{

        currentSong = index;

        loadSong(currentSong);

        playSong();

    });

    playlist.appendChild(li);

});
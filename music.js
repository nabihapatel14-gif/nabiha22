const songs = [
{title:"Lofi Chill", file:"music/lofi.mp3", category:"lofi"},
{title:"Pop Song", file:"music/pop.mp3", category:"pop"},
{title:"Rock Song", file:"music/rock.mp3", category:"rock"}
];

const audio = document.getElementById("audio");
const playlist = document.getElementById("playlist");
const search = document.getElementById("search");
const category = document.getElementById("category");
const volume = document.getElementById("volume");

let currentSong = 0;

function loadPlaylist(filterText="", filterCategory="all"){
playlist.innerHTML="";

songs
.filter(song => 
song.title.toLowerCase().includes(filterText.toLowerCase()) &&
(filterCategory==="all" || song.category===filterCategory)
)
.forEach((song,index)=>{
const li=document.createElement("li");
li.textContent=song.title+" ("+song.category+")";

li.onclick=()=>{
currentSong=index;
playSong();
}

playlist.appendChild(li);
});
}

function playSong(){
audio.src=songs[currentSong].file;
audio.play();
}

function playPause(){
if(audio.paused){
audio.play();
}else{
audio.pause();
}
}

function nextSong(){
currentSong=(currentSong+1)%songs.length;
playSong();
}

function prevSong(){
currentSong=(currentSong-1+songs.length)%songs.length;
playSong();
}

volume.addEventListener("input",()=>{
audio.volume=volume.value;
});

search.addEventListener("input",()=>{
loadPlaylist(search.value,category.value);
});

category.addEventListener("change",()=>{
loadPlaylist(search.value,category.value);
});

loadPlaylist();
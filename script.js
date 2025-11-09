// --- PAGE NAVIGATION LOGIC ---
let currentPage = 1;
const totalPages = 5;

function goToPage(pageNumber) {
    if (pageNumber < 1 || pageNumber > totalPages) return;

    // Hide current page
    document.getElementById(`page${currentPage}`).classList.remove('active');
    
    // Update and show new page
    currentPage = pageNumber;
    document.getElementById(`page${currentPage}`).classList.add('active');

    // Special behavior for Page 4 (Music) - ensure audio is paused/started appropriately
    if (currentPage === 4) {
        // You might want to auto-play here, but browsers often block it. 
        // We'll leave it to manual play for best results.
        // audioPlayer.play().catch(e => console.log("Play was blocked by browser:", e));
    } else {
        // Pause audio when leaving the music page
        audioPlayer.pause();
        document.getElementById('play-pause-btn').textContent = '▶️';
    }
}

// Initial load
document.addEventListener('DOMContentLoaded', () => {
    goToPage(1); // Start on page 1
});


// --- PAGE 2: INTERACTIVE HEART GAME LOGIC ---
const targetCell = document.querySelector('.cell[data-index="4"]');
const nextBtnPage2 = document.getElementById('next-page-2');
const gameMessage = document.getElementById('game-message');
let isHeartFilled = false;

targetCell.addEventListener('click', () => {
    if (!isHeartFilled) {
        targetCell.innerHTML = '❤️'; // Change to a heart
        isHeartFilled = true;
        nextBtnPage2.classList.remove('disabled');
        gameMessage.classList.remove('hidden');
    }
});


// --- PAGE 4: CUSTOM AUDIO PLAYER LOGIC ---
const audioPlayer = document.getElementById('custom-audio');
const songs = [
    { title: " Die with a smile ", image: "https://i.imgur.com/L1d4g0E.png" }, // Replace with your image URLs
    { title: "If The World Was Ending", image: "https://i.imgur.com/v8tT9oX.png" }, 
    { title: "Still with you ", image: "https://i.imgur.com/2s3X42m.png" } 
];
let currentTrackIndex = 0;

function updatePlayer() {
    const track = songs[currentTrackIndex];
    document.getElementById('song-title').textContent = track.title;
    document.getElementById('player-image').src = track.image;
    
    // Update the audio source for the new track (assuming files are named track-1.mp3, track-2.mp3, etc)
    // NOTE: You must update the HTML <audio> source URLs to match your files!
    // The code below is a simplification, the main <source> tag in HTML is what matters.
    // For a simple card, the user will have to manually update the HTML <source> tags.
}

function togglePlayPause() {
    const btn = document.getElementById('play-pause-btn');
    if (audioPlayer.paused) {
        audioPlayer.play();
        btn.textContent = '⏸️';
        document.getElementById('player-status').textContent = '🎶 NOW PLAYING 🎶';
    } else {
        audioPlayer.pause();
        btn.textContent = '▶️';
        document.getElementById('player-status').textContent = 'PAUSED';
    }
}

function changeTrack(direction) {
    if (direction === 'next') {
        currentTrackIndex = (currentTrackIndex + 1) % songs.length;
    } else if (direction === 'prev') {
        currentTrackIndex = (currentTrackIndex - 1 + songs.length) % songs.length;
    }
    
    // Pause the old track and update to the new one
    audioPlayer.pause();
    document.getElementById('player-status').textContent = 'LOADING...';
    
    // Change the image and title instantly
    updatePlayer();

    // Since audio source can't be easily changed in a simple way for all browsers
    // we instruct the user to change the <source> tags in index.html for a simple file
    // For a fully functional playlist, you would use a more complex structure (e.g. an array of audio sources)
    // For now, we will just update the visual and remind the user to change the song in HTML.
    
    // In a real application, you would change the audioPlayer.src here:
    // audioPlayer.src = `path/to/your-song-file-${currentTrackIndex + 1}.mp3`;
    // audioPlayer.load();
    // audioPlayer.play().catch(e => console.log("Play was blocked on track change:", e));

    document.getElementById('play-pause-btn').textContent = '▶️';
    setTimeout(() => { 
        document.getElementById('player-status').textContent = 'PAUSED'; 
    }, 1000); // Simulate loading time
}

// Ensure the player is initialized correctly on load
updatePlayer();

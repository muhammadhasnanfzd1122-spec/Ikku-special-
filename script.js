let currentPage = 1;
const totalPages = 10;

// Page Navigation
function showPage(pageNum) {
  currentPage = pageNum;

  document.querySelectorAll('.page').forEach((p) => p.classList.remove('active'));
  document.getElementById(`page${currentPage}`).classList.add('active');

  // Update Progress Bar & Indicator
  document.getElementById('progressBar').style.width = `${(currentPage / totalPages) * 100}%`;
  document.getElementById('pageIndicator').textContent = `Page ${currentPage} / ${totalPages}`;

  // Pause video if leaving Snap page
  const snapVideo = document.getElementById('snapVideo');
  if (currentPage !== 6 && snapVideo) {
    snapVideo.pause();
  }

  // Auto-start Alfaaz on first click
  if (currentPage === 2 && !isMusicStarted) {
    toggleMusic(true);
  }
}

function nextPage() {
  if (currentPage < totalPages) showPage(currentPage + 1);
}
function prevPage() {
  if (currentPage > 1) showPage(currentPage - 1);
}
function goToPage(num) {
  showPage(num);
}

// Music Player (Alfaaz)
const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
const musicText = document.getElementById('musicText');
let isPlaying = false;
let isMusicStarted = false;

function toggleMusic(forcePlay = false) {
  if (forcePlay || !isPlaying) {
    bgMusic.play().then(() => {
      isPlaying = true;
      isMusicStarted = true;
      musicText.textContent = 'Pause Alfaaz';
    }).catch(() => {
      musicText.textContent = 'Play Alfaaz';
    });
  } else {
    bgMusic.pause();
    isPlaying = false;
    musicText.textContent = 'Play Alfaaz';
  }
}
musicBtn.addEventListener('click', () => toggleMusic());

// 2 Photos Slider
let currentPhoto = 0;
const photos = document.querySelectorAll('.photo-slide');
const photoCounter = document.getElementById('photoCounter');

function changePhoto(step) {
  photos[currentPhoto].classList.remove('active-slide');
  currentPhoto = (currentPhoto + step + photos.length) % photos.length;
  photos[currentPhoto].classList.add('active-slide');
  photoCounter.textContent = `${currentPhoto + 1} / ${photos.length}`;
}

// 15 Snap Videos Slider (Autoplay + Tap to Pause/Play)
let currentVideo = 1;
const totalVideos = 15;
const snapVideo = document.getElementById('snapVideo');
const videoWrapper = document.querySelector('.video-wrapper');
const videoOverlay = document.getElementById('videoOverlay');
const soundChip = document.getElementById('soundChip');
const videoCounter = document.getElementById('videoCounter');
const videoCaption = document.getElementById('videoCaption');
let hudTimer = null;

const videoCaptions = [
  'Cute Moment 💖',
  'Meri Bestie Ikku ✨',
  'Ye wali snap fav hai 🥺',
  'Aise hi smile karti raho 😊',
  'Pure happiness ❤️',
  'Always first priority 🌸',
  'Best online dost ever!',
  'Kitni pyari lag rahi ho ✨',
  'Mood fresh karne wali snap 💫',
  'Ek aur pyaari yaad 💕',
  'Ikku special moment 🌟',
  'No one can replace you 🤍',
  'My favourite person 🌷',
  'Hamesha khush rehna 🥰',
  'Forever Besties ❤️'
];

function flashHud(symbol) {
  videoOverlay.textContent = symbol;
  videoWrapper.classList.add('show-hud');
  clearTimeout(hudTimer);
  hudTimer = setTimeout(() => {
    videoWrapper.classList.remove('show-hud');
  }, 700);
}

function playCurrentVideo() {
  if (!snapVideo) return;
  snapVideo.play().then(() => {
    videoWrapper.classList.remove('paused');
    videoOverlay.textContent = '⏸';
  }).catch(() => {
    videoWrapper.classList.add('paused');
    videoOverlay.textContent = '▶';
  });
}

function toggleVideoPlay() {
  if (!snapVideo) return;
  if (snapVideo.paused) {
    playCurrentVideo();
    flashHud('⏸');
  } else {
    snapVideo.pause();
    videoWrapper.classList.add('paused');
    videoOverlay.textContent = '▶';
  }
}

function toggleVideoSound() {
  if (!snapVideo) return;
  snapVideo.muted = !snapVideo.muted;
  soundChip.textContent = snapVideo.muted ? '🔇 Unmute' : '🔊 Sound On';
  if (snapVideo.paused) playCurrentVideo();
}

function changeVideo(step) {
  currentVideo += step;
  if (currentVideo > totalVideos) currentVideo = 1;
  if (currentVideo < 1) currentVideo = totalVideos;

  snapVideo.pause();
  snapVideo.src = `media/snap${currentVideo}.mp4`;
  snapVideo.load();
  videoCounter.textContent = `${currentVideo} / ${totalVideos}`;
  videoCaption.textContent = `Snap #${currentVideo} — ${videoCaptions[currentVideo - 1]}`;
  playCurrentVideo();
  flashHud('▶');
}
// Cute Quiz
function checkQuiz(btn, isCorrect) {
  document.querySelectorAll('.quiz-btn').forEach((b) => {
    b.classList.remove('correct', 'wrong');
  });
  const feedback = document.getElementById('quizFeedback');
  if (isCorrect) {
    btn.classList.add('correct');
    feedback.textContent = 'Bilkul sahi jawab! Tum hi ho meri first priority Ikku ❤️';
  } else {
    btn.classList.add('wrong');
    feedback.textContent = 'Galat jawab! Dobara try karo 😉';
  }
}

// Open When Messages
function showEnvMsg(type) {
  const envText = document.getElementById('envText');
  if (type === 'sad') {
    envText.textContent = 'Sad mat ho Ikku. Mujhe ek message karo, main yahin hoon tumhari saari baatein sunne ke liye. Tumhari smile sabse important hai! 🤍';
  } else if (type === 'miss') {
    envText.textContent = 'Jab bhi miss karo, bas ye website ya apni snaps dekh lena — aur ek text daal dena, main turant reply karunga! 🥺';
  } else {
    envText.textContent = 'Main chahta hoon tum hamesha aise hi khush raho aur haste raho. Tumhari khushi mere liye sab kuch hai! ✨';
  }
}

// Floating Hearts Generator
const heartsBg = document.getElementById('heartsBg');
function createHeart(fast = false) {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.innerHTML = '❤';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (Math.random() * 16 + 12) + 'px';
  heart.style.animationDuration = (fast ? Math.random() * 2 + 2 : Math.random() * 4 + 5) + 's';
  heartsBg.appendChild(heart);
  setTimeout(() => heart.remove(), fast ? 4500 : 9000);
}
setInterval(() => createHeart(false), 650);

// Final Heart Shower Surprise
function triggerHeartShower() {
  for (let i = 0; i < 30; i++) {
    setTimeout(() => createHeart(true), i * 80);
  }
}

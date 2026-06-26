

document.addEventListener('DOMContentLoaded', () => {

  
  const video     = document.getElementById('wildlifeVideo');
  const frame     = document.getElementById('videoFrame');
  const toggleBtn = document.getElementById('toggleBtn');
  const statusEl  = document.getElementById('status');

  
  const updateUI = () => {
    if (video.hidden) {
      toggleBtn.textContent = 'Show & play video';
      statusEl.textContent  = 'The video is hidden.';
    } else if (video.paused) {
      toggleBtn.textContent = 'Play video';
      statusEl.textContent  = 'The video is paused.';
    } else {
      toggleBtn.textContent = 'Hide video';
      statusEl.textContent  = 'The video is playing.';
    }
  };

 
  toggleBtn.addEventListener('click', () => {
    if (video.paused) {
      // Not playing -> make it visible, then play it
      video.hidden = false;
      frame.classList.remove('is-hidden');
      video.play();
    } else {
      // Already playing -> pause it and hide it
      video.pause();
      video.hidden = true;
      frame.classList.add('is-hidden');
    }
    updateUI();
  });

  
  video.addEventListener('play',  updateUI);
  video.addEventListener('pause', updateUI);

 
  updateUI();
});

/* ==========================================
   LyLyEcogroup - Simple JavaScript
   ========================================== */

// Like functionality
function toggleLike(button) {
  const isLiked = button.classList.toggle('liked');
  const icon = button.querySelector('i');
  
  if (isLiked) {
    icon.className = 'fas fa-heart';
  } else {
    icon.className = 'far fa-heart';
  }
}

// Double tap to like
function doubleTapLike(img) {
  const heartOverlay = img.parentElement.querySelector('.heart-overlay');
  const likeBtn = img.closest('.post').querySelector('.action-btn');
  
  // Show heart animation
  heartOverlay.classList.add('show');
  setTimeout(() => heartOverlay.classList.remove('show'), 1000);
  
  // Set liked state
  if (!likeBtn.classList.contains('liked')) {
    toggleLike(likeBtn);
  }
}

// Save functionality
function toggleSave(button) {
  const isSaved = button.classList.toggle('saved');
  const icon = button.querySelector('i');
  
  if (isSaved) {
    icon.className = 'fas fa-bookmark';
  } else {
    icon.className = 'far fa-bookmark';
  }
}

// Comment input
function togglePostBtn(input) {
  const btn = input.parentElement.querySelector('.post-btn');
  if (input.value.trim()) {
    btn.classList.add('active');
  } else {
    btn.classList.remove('active');
  }
}

// Story viewer
function viewStory(storyEl) {
  const img = storyEl.querySelector('.story-ring img').src;
  const overlay = document.getElementById('storyOverlay');
  const storyImage = document.getElementById('storyImage');
  
  // Use a random picsum image for story content
  storyImage.src = `https://picsum.photos/seed/${Date.now()}/400/700`;
  overlay.classList.add('active');
  
  // Mark as seen
  storyEl.classList.add('seen');
  
  // Auto close after 5 seconds
  setTimeout(closeStory, 5000);
}

function closeStory() {
  document.getElementById('storyOverlay').classList.remove('active');
}

// Follow button
document.querySelectorAll('.follow-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    if (this.textContent === 'Theo dõi') {
      this.textContent = 'Đang theo dõi';
      this.style.color = 'var(--text-secondary)';
    } else {
      this.textContent = 'Theo dõi';
      this.style.color = 'var(--primary)';
    }
  });
});

// Close story on click outside or ESC
document.getElementById('storyOverlay').addEventListener('click', function(e) {
  if (e.target === this) closeStory();
});

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeStory();
});

// Create post placeholder
function openCreatePost() {
  alert('Chức năng tạo bài viết sẽ được bổ sung sau!');
}

console.log('LyLyEcogroup loaded! 🌸');

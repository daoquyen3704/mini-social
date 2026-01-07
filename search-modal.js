/* ==========================================
   Search Modal JavaScript
   ========================================== */

function openSearchModal() {
  document.getElementById('searchModalOverlay').classList.add('active');
  document.getElementById('searchModalInput').focus();
  document.body.style.overflow = 'hidden';
}

function closeSearchModal() {
  document.getElementById('searchModalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

function handleModalSearch(value) {
  // Handle search logic here
  console.log('Searching:', value);
}

function clearModalSearch() {
  document.getElementById('searchModalInput').value = '';
}

// Close on Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeSearchModal();
  }
});

// Inject search modal HTML if not exists
function injectSearchModal() {
  if (document.getElementById('searchModalOverlay')) return;
  
  const modalHTML = `
  <div class="search-modal-overlay" id="searchModalOverlay" onclick="closeSearchModal()">
    <div class="search-modal" onclick="event.stopPropagation()">
      <div class="search-modal-header">
        <h2>Tìm kiếm</h2>
        <button class="search-modal-close" onclick="closeSearchModal()">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="search-modal-input">
        <i class="fas fa-search"></i>
        <input type="text" id="searchModalInput" placeholder="Tìm kiếm..." oninput="handleModalSearch(this.value)">
        <button class="search-clear-btn" onclick="clearModalSearch()">
          <i class="fas fa-times-circle"></i>
        </button>
      </div>
      <div class="search-modal-content">
        <div class="search-recent" id="searchRecent">
          <div class="search-section-header">
            <span>Gần đây</span>
            <button>Xóa tất cả</button>
          </div>
          <div class="search-result-item">
            <img src="https://i.pravatar.cc/150?img=12" alt="">
            <div class="search-result-info">
              <span class="username">nguyen.hung</span>
              <span class="name">Nguyễn Văn Hùng</span>
            </div>
            <button class="remove-search"><i class="fas fa-times"></i></button>
          </div>
          <div class="search-result-item">
            <img src="https://i.pravatar.cc/150?img=45" alt="">
            <div class="search-result-info">
              <span class="username">phuong.thao</span>
              <span class="name">Phương Thảo</span>
            </div>
            <button class="remove-search"><i class="fas fa-times"></i></button>
          </div>
          <div class="search-result-item hashtag">
            <div class="hashtag-icon"><i class="fas fa-hashtag"></i></div>
            <div class="search-result-info">
              <span class="username">#hoatuoi</span>
              <span class="name">2.5K bài viết</span>
            </div>
            <button class="remove-search"><i class="fas fa-times"></i></button>
          </div>
        </div>
      </div>
    </div>
  </div>`;
  
  document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Auto inject modal on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectSearchModal);
} else {
  injectSearchModal();
}

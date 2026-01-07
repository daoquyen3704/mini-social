/* ==========================================
   Navbar Component - LyLyEcogroup
   Auto-inject sidebar navigation
   ========================================== */

// Get current page to highlight active nav item
function getCurrentPage() {
  const path = window.location.pathname;
  const page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
  return page;
}

// Generate navbar HTML
function getNavbarHTML() {
  const currentPage = getCurrentPage();
  
  const navItems = [
    { href: 'index.html', icon: 'fas fa-house', label: 'Trang chủ' },
    { href: '#', icon: 'fas fa-search', label: 'Tìm kiếm', onclick: 'openSearchModal(); return false;' },
    { href: 'explore.html', icon: 'fas fa-compass', label: 'Khám phá' },
    { href: 'reels.html', icon: 'fas fa-film', label: 'Reels' },
    { href: 'messages.html', icon: 'far fa-paper-plane', label: 'Tin nhắn' },
    { href: 'notifications.html', icon: 'far fa-heart', label: 'Thông báo' },
    { href: 'create.html', icon: 'far fa-plus-square', label: 'Tạo' },
    { href: 'profile.html', icon: 'profile', label: 'Trang cá nhân', isProfile: true }
  ];

  const navItemsHTML = navItems.map(item => {
    const isActive = item.href === currentPage;
    const activeClass = isActive ? ' active' : '';
    const profileClass = item.isProfile ? ' nav-profile' : '';
    const onclick = item.onclick ? ` onclick="${item.onclick}"` : '';
    
    // Use solid icon for active state
    let iconClass = item.icon;
    if (isActive && iconClass.startsWith('far ')) {
      iconClass = iconClass.replace('far ', 'fas ');
    }
    
    if (item.isProfile) {
      return `<a href="${item.href}" class="nav-item${activeClass}${profileClass}"${onclick}><img src="https://i.pravatar.cc/150?img=33" alt="Avatar"><span>${item.label}</span></a>`;
    }
    
    return `<a href="${item.href}" class="nav-item${activeClass}${profileClass}"${onclick}><i class="${iconClass}"></i><span>${item.label}</span></a>`;
  }).join('\n      ');

  return `
  <nav class="sidebar" id="mainSidebar">
    <div class="logo"><span>LyLyEcogroup</span></div>
    <div class="nav-menu">
      ${navItemsHTML}
    </div>
    <div class="more-menu">
      <a href="#" class="nav-item"><i class="fas fa-bars"></i><span>Xem thêm</span></a>
    </div>
  </nav>`;
}

// Inject navbar into page
function injectNavbar() {
  // Check if navbar already exists
  if (document.getElementById('mainSidebar')) return;
  
  // Find existing sidebar and replace, or insert at beginning of body
  const existingSidebar = document.querySelector('.sidebar');
  if (existingSidebar) {
    existingSidebar.outerHTML = getNavbarHTML();
  } else {
    document.body.insertAdjacentHTML('afterbegin', getNavbarHTML());
  }
}

// Auto inject on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectNavbar);
} else {
  injectNavbar();
}

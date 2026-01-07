/* ==========================================
   Messages Modal JavaScript
   Auto-inject modal và handle interactions
   ========================================== */

// Sample messages data
const conversationsData = [
  {
    id: 1,
    name: 'Nguyễn Văn Hùng',
    avatar: 'https://i.pravatar.cc/150?img=12',
    lastMessage: 'Đã gửi một ảnh',
    time: '2 giờ',
    online: true,
    unread: false,
    messages: [
      { type: 'received', text: 'Chào bạn! Hôm nay thế nào?', time: '14:30' },
      { type: 'sent', text: 'Chào! Mình khỏe, còn bạn?', time: '14:32' },
      { type: 'received', text: 'Mình cũng tốt! Cuối tuần này có rảnh không?', time: '14:35' },
      { type: 'sent', text: 'Có chứ! Mình rảnh từ chiều thứ 7 nè 😊', time: '14:38' }
    ]
  },
  {
    id: 2,
    name: 'Phương Thảo',
    avatar: 'https://i.pravatar.cc/150?img=45',
    lastMessage: 'Ok bạn nhé! 👍',
    time: '5 giờ',
    online: false,
    unread: true,
    messages: [
      { type: 'received', text: 'Bạn ơi cho mình hỏi về sản phẩm được không?', time: '10:20' },
      { type: 'sent', text: 'Được chứ! Bạn muốn hỏi gì?', time: '10:22' },
      { type: 'received', text: 'Ok bạn nhé! 👍', time: '10:25' }
    ]
  },
  {
    id: 3,
    name: 'Đức Anh',
    avatar: 'https://i.pravatar.cc/150?img=5',
    lastMessage: 'Haha vui ghê 😂',
    time: '1 ngày',
    online: true,
    unread: false,
    messages: [
      { type: 'received', text: 'Haha vui ghê 😂', time: 'Yesterday' }
    ]
  }
];

let currentConversation = null;

// Open messages modal
function openMessagesModal() {
  document.getElementById('messagesModalOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

// Close messages modal
function closeMessagesModal() {
  document.getElementById('messagesModalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

// Select conversation
function selectConversation(conversationId) {
  currentConversation = conversationsData.find(c => c.id === conversationId);
  
  // Update UI
  document.querySelectorAll('.modal-conversation-item').forEach(item => {
    item.classList.remove('active');
  });
  
  const selectedItem = document.querySelector(`[data-conv-id="${conversationId}"]`);
  if (selectedItem) {
    selectedItem.classList.add('active');
  }
  
  // Show chat area
  renderChatArea();
}

// Render chat area
function renderChatArea() {
  const chatArea = document.querySelector('.modal-chat-area');
  const emptyState = chatArea.querySelector('.modal-chat-empty');
  
  if (!currentConversation) {
    if (emptyState) emptyState.style.display = 'flex';
    return;
  }
  
  if (emptyState) emptyState.style.display = 'none';
  
  // Update header
  const header = chatArea.querySelector('.modal-chat-header');
  if (header) {
    header.innerHTML = `
      <img src="${currentConversation.avatar}" alt="" class="modal-chat-avatar">
      <div class="modal-chat-header-info">
        <div class="modal-chat-name">${currentConversation.name}</div>
        <div class="modal-chat-status">${currentConversation.online ? 'Đang hoạt động' : 'Hoạt động ' + currentConversation.time + ' trước'}</div>
      </div>
      <div class="modal-chat-actions">
        <button><i class="fas fa-phone"></i></button>
        <button><i class="fas fa-video"></i></button>
        <button><i class="fas fa-info-circle"></i></button>
      </div>
    `;
  }
  
  // Render messages
  const messagesContainer = chatArea.querySelector('.modal-chat-messages');
  if (messagesContainer) {
    messagesContainer.innerHTML = currentConversation.messages.map(msg => `
      <div class="modal-message ${msg.type}">
        ${msg.type === 'received' ? `<img src="${currentConversation.avatar}" alt="" class="modal-msg-avatar">` : ''}
        <div class="modal-msg-content">
          <p>${msg.text}</p>
          <span class="modal-msg-time">${msg.time}</span>
        </div>
      </div>
    `).join('');
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }
}

// Send message
function sendModalMessage() {
  const input = document.getElementById('modalMessageInput');
  const text = input.value.trim();
  
  if (!text || !currentConversation) return;
  
  // Add message to current conversation
  const newMessage = {
    type: 'sent',
    text: text,
    time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
  };
  
  currentConversation.messages.push(newMessage);
  
  // Re-render chat
  renderChatArea();
  
  // Clear input
  input.value = '';
}

// Inject modal HTML
function injectMessagesModal() {
  if (document.getElementById('messagesModalOverlay')) return;
  
  const conversationsHTML = conversationsData.map(conv => `
    <div class="modal-conversation-item ${conv.unread ? 'unread' : ''}" data-conv-id="${conv.id}" onclick="selectConversation(${conv.id})">
      <img src="${conv.avatar}" alt="" class="modal-conv-avatar ${conv.online ? 'online' : ''}">
      <div class="modal-conv-info">
        <div class="modal-conv-name">${conv.name}</div>
        <div class="modal-conv-last">${conv.lastMessage} • ${conv.time}</div>
      </div>
      ${conv.unread ? '<div class="modal-unread-dot"></div>' : ''}
    </div>
  `).join('');
  
  const modalHTML = `
  <div class="messages-modal-overlay" id="messagesModalOverlay" onclick="if(event.target === this) closeMessagesModal()">
    <div class="messages-modal">
      <div class="messages-modal-header">
        <h2>Tin nhắn</h2>
        <button class="messages-modal-close" onclick="closeMessagesModal()">
          <i class="fas fa-times"></i>
        </button>
      </div>
      
      <div class="messages-modal-body">
        <!-- Conversations List -->
        <div class="modal-conversations-list">
          <div class="modal-conversations-header">
            <h3>_ddq04</h3>
            <button class="modal-new-message-btn">
              <i class="far fa-edit"></i> Tin nhắn mới
            </button>
          </div>
          <div class="modal-conversations">
            ${conversationsHTML}
          </div>
        </div>
        
        <!-- Chat Area -->
        <div class="modal-chat-area">
          <div class="modal-chat-empty">
            <i class="far fa-paper-plane"></i>
            <h3>Tin nhắn của bạn</h3>
            <p>Gửi ảnh và tin nhắn riêng tư cho bạn bè.</p>
          </div>
          
          <div class="modal-chat-header" style="display: none;">
          </div>
          
          <div class="modal-chat-messages" style="display: none;">
          </div>
          
          <div class="modal-chat-input" style="display: none;">
            <button class="modal-emoji-btn"><i class="far fa-smile"></i></button>
            <input type="text" id="modalMessageInput" placeholder="Nhắn tin..." onkeypress="if(event.key==='Enter') sendModalMessage()">
            <div class="modal-chat-input-actions">
              <button><i class="fas fa-microphone"></i></button>
              <button><i class="far fa-image"></i></button>
              <button><i class="far fa-heart"></i></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
  
  document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// Show/hide chat elements when conversation selected
function renderChatArea() {
  const chatArea = document.querySelector('.modal-chat-area');
  const emptyState = chatArea.querySelector('.modal-chat-empty');
  const header = chatArea.querySelector('.modal-chat-header');
  const messages = chatArea.querySelector('.modal-chat-messages');
  const input = chatArea.querySelector('.modal-chat-input');
  
  if (!currentConversation) {
    emptyState.style.display = 'flex';
    header.style.display = 'none';
    messages.style.display = 'none';
    input.style.display = 'none';
    return;
  }
  
  emptyState.style.display = 'none';
  header.style.display = 'flex';
  messages.style.display = 'flex';
  input.style.display = 'flex';
  
  // Update header
  header.innerHTML = `
    <img src="${currentConversation.avatar}" alt="" class="modal-chat-avatar">
    <div class="modal-chat-header-info">
      <div class="modal-chat-name">${currentConversation.name}</div>
      <div class="modal-chat-status">${currentConversation.online ? 'Đang hoạt động' : 'Hoạt động ' + currentConversation.time + ' trước'}</div>
    </div>
    <div class="modal-chat-actions">
      <button><i class="fas fa-phone"></i></button>
      <button><i class="fas fa-video"></i></button>
      <button><i class="fas fa-info-circle"></i></button>
    </div>
  `;
  
  // Render messages
  messages.innerHTML = currentConversation.messages.map(msg => `
    <div class="modal-message ${msg.type}">
      ${msg.type === 'received' ? `<img src="${currentConversation.avatar}" alt="" class="modal-msg-avatar">` : ''}
      <div class="modal-msg-content">
        <p>${msg.text}</p>
        <span class="modal-msg-time">${msg.time}</span>
      </div>
    </div>
  `).join('');
  
  // Scroll to bottom
  messages.scrollTop = messages.scrollHeight;
}

// Close on Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeMessagesModal();
  }
});

// Auto inject on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectMessagesModal);
} else {
  injectMessagesModal();
}

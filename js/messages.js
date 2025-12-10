// Messages JavaScript - Real-time messaging with API integration

let currentConversation = null;
let currentUser = { id: 'mentor-001', name: 'John Mentor', role: 'mentor' };
let conversations = [];
let allMessages = [];

// Initialize page
document.addEventListener('DOMContentLoaded', async function() {
    await loadData();
    renderConversations();
    setupEventListeners();
});

// Load data from API
async function loadData() {
    try {
        // Load users
        const usersResponse = await fetch('tables/users?limit=100');
        const usersData = await usersResponse.json();
        window.users = usersData.data || [];
        
        // Load messages
        const messagesResponse = await fetch('tables/messages?limit=100&sort=-sent_at');
        const messagesData = await messagesResponse.json();
        allMessages = messagesData.data || [];
        
        // Load relationships
        const relsResponse = await fetch('tables/mentorship_relationships?limit=100');
        const relsData = await relsResponse.json();
        window.relationships = relsData.data || [];
        
        // Group messages into conversations
        groupConversations();
        
        console.log('Loaded:', window.users.length, 'users,', allMessages.length, 'messages');
    } catch (error) {
        console.error('Error loading data:', error);
        // Use fallback demo data
        useFallbackData();
    }
}

// Group messages into conversations
function groupConversations() {
    const convMap = {};
    
    allMessages.forEach(msg => {
        const convId = msg.conversation_id || `conv-${msg.sender_id}-${msg.recipient_id}`;
        
        if (!convMap[convId]) {
            // Find the other user
            const otherUserId = msg.sender_id === currentUser.id ? msg.recipient_id : msg.sender_id;
            const otherUser = window.users.find(u => u.id === otherUserId);
            
            convMap[convId] = {
                id: convId,
                user: otherUser || { 
                    id: otherUserId, 
                    first_name: 'Unknown', 
                    last_name: 'User',
                    avatar_initials: 'UU'
                },
                messages: [],
                unreadCount: 0,
                lastMessage: null
            };
        }
        
        convMap[convId].messages.push(msg);
        
        // Count unread messages sent TO current user
        if (msg.recipient_id === currentUser.id && !msg.is_read) {
            convMap[convId].unreadCount++;
        }
        
        // Track last message
        if (!convMap[convId].lastMessage || new Date(msg.sent_at) > new Date(convMap[convId].lastMessage.sent_at)) {
            convMap[convId].lastMessage = msg;
        }
    });
    
    conversations = Object.values(convMap).sort((a, b) => {
        return new Date(b.lastMessage.sent_at) - new Date(a.lastMessage.sent_at);
    });
}

// Render conversations list
function renderConversations() {
    const container = document.getElementById('conversationsList');
    
    if (conversations.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="padding: 40px 20px;">
                <p class="text-muted">No conversations yet</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = conversations.map(conv => {
        const user = conv.user;
        const lastMsg = conv.lastMessage;
        const isUnread = conv.unreadCount > 0;
        const timeAgo = getTimeAgo(lastMsg.sent_at);
        
        return `
            <div class="conversation-item ${isUnread ? 'unread' : ''}" onclick="selectConversation('${conv.id}')" data-conv-id="${conv.id}">
                <div class="avatar-md">${user.avatar_initials || 'U'}</div>
                <div class="conversation-info">
                    <div class="conversation-header">
                        <h4>${user.first_name} ${user.last_name}</h4>
                        <span class="time-ago">${timeAgo}</span>
                    </div>
                    <p class="last-message">${truncate(stripHtml(lastMsg.message_text), 60)}</p>
                </div>
                ${isUnread ? `<span class="badge badge-accent">${conv.unreadCount}</span>` : ''}
            </div>
        `;
    }).join('');
}

// Select conversation
function selectConversation(convId) {
    currentConversation = conversations.find(c => c.id === convId);
    
    if (!currentConversation) return;
    
    // Update UI
    document.querySelectorAll('.conversation-item').forEach(el => {
        el.classList.remove('active');
    });
    document.querySelector(`[data-conv-id="${convId}"]`)?.classList.add('active');
    
    // Update chat header
    const user = currentConversation.user;
    document.getElementById('chatAvatar').textContent = user.avatar_initials;
    document.getElementById('chatName').textContent = `${user.first_name} ${user.last_name}`;
    document.getElementById('chatStatus').textContent = user.job_title || 'Mentee';
    
    // Show chat input
    document.getElementById('chatInput').style.display = 'flex';
    
    // Render messages
    renderMessages();
    
    // Mark messages as read
    markAsRead(convId);
}

// Render messages
function renderMessages() {
    const container = document.getElementById('chatMessages');
    const messages = currentConversation.messages.sort((a, b) => 
        new Date(a.sent_at) - new Date(b.sent_at)
    );
    
    container.innerHTML = messages.map(msg => {
        const isSent = msg.sender_id === currentUser.id;
        const isAI = msg.is_ai_suggested;
        const time = formatTime(msg.sent_at);
        
        return `
            <div class="message ${isSent ? 'sent' : 'received'} ${isAI ? 'ai-message' : ''}">
                ${isAI ? '<div class="ai-badge">🤖 AI Suggestion</div>' : ''}
                <div class="message-content">
                    <p>${msg.message_text}</p>
                    <span class="message-time">${time}</span>
                </div>
            </div>
        `;
    }).join('');
    
    // Scroll to bottom
    container.scrollTop = container.scrollHeight;
}

// Send message
async function sendMessage() {
    const input = document.getElementById('messageInput');
    const text = input.value.trim();
    
    if (!text || !currentConversation) return;
    
    const newMessage = {
        conversation_id: currentConversation.id,
        sender_id: currentUser.id,
        recipient_id: currentConversation.user.id,
        message_text: text,
        message_type: 'text',
        is_read: false,
        is_ai_suggested: false,
        sent_at: new Date().toISOString()
    };
    
    try {
        const response = await fetch('tables/messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newMessage)
        });
        
        const savedMessage = await response.json();
        
        // Add to local state
        allMessages.push(savedMessage);
        currentConversation.messages.push(savedMessage);
        currentConversation.lastMessage = savedMessage;
        
        // Update UI
        renderMessages();
        renderConversations();
        
        // Clear input
        input.value = '';
        
        console.log('Message sent:', savedMessage);
    } catch (error) {
        console.error('Error sending message:', error);
        alert('Failed to send message. Please try again.');
    }
}

// Mark messages as read
async function markAsRead(convId) {
    const conv = conversations.find(c => c.id === convId);
    if (!conv) return;
    
    const unreadMessages = conv.messages.filter(m => 
        m.recipient_id === currentUser.id && !m.is_read
    );
    
    for (const msg of unreadMessages) {
        try {
            await fetch(`tables/messages/${msg.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    is_read: true,
                    read_at: new Date().toISOString()
                })
            });
            
            msg.is_read = true;
        } catch (error) {
            console.error('Error marking message as read:', error);
        }
    }
    
    conv.unreadCount = 0;
    renderConversations();
}

// Send new message (from modal)
async function sendNewMessage() {
    const recipientId = document.getElementById('newMessageRecipient').value;
    const text = document.getElementById('newMessageText').value.trim();
    
    if (!recipientId || !text) {
        alert('Please select a recipient and enter a message');
        return;
    }
    
    const newMessage = {
        conversation_id: `conv-${currentUser.id}-${recipientId}`,
        sender_id: currentUser.id,
        recipient_id: recipientId,
        message_text: text,
        message_type: 'text',
        is_read: false,
        is_ai_suggested: false,
        sent_at: new Date().toISOString()
    };
    
    try {
        const response = await fetch('tables/messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newMessage)
        });
        
        const savedMessage = await response.json();
        
        // Reload conversations
        await loadData();
        renderConversations();
        
        // Close modal and select new conversation
        closeModal('newMessageModal');
        selectConversation(newMessage.conversation_id);
        
        console.log('New message sent:', savedMessage);
    } catch (error) {
        console.error('Error sending message:', error);
        alert('Failed to send message. Please try again.');
    }
}

// Setup event listeners
function setupEventListeners() {
    // Enter key to send
    document.getElementById('messageInput')?.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    // Search messages
    document.getElementById('searchMessages')?.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase();
        document.querySelectorAll('.conversation-item').forEach(item => {
            const text = item.textContent.toLowerCase();
            item.style.display = text.includes(query) ? 'flex' : 'none';
        });
    });
    
    // Load recipients for new message modal
    if (window.users) {
        const select = document.getElementById('newMessageRecipient');
        window.users.filter(u => u.id !== currentUser.id).forEach(user => {
            const option = document.createElement('option');
            option.value = user.id;
            option.textContent = `${user.first_name} ${user.last_name} - ${user.job_title || user.role}`;
            select?.appendChild(option);
        });
    }
}

// Helper functions
function getTimeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
    return date.toLocaleDateString();
}

function formatTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' });
}

function truncate(str, length) {
    return str.length > length ? str.substring(0, length) + '...' : str;
}

function stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
}

function viewMenteeProfile() {
    if (currentConversation) {
        window.location.href = `profile.html?user=${currentConversation.user.id}`;
    }
}

function scheduleSession() {
    if (currentConversation) {
        window.location.href = `scheduler.html?mentee=${currentConversation.user.id}`;
    }
}

// Fallback data if API fails
function useFallbackData() {
    window.users = [
        { id: 'mentor-001', first_name: 'John', last_name: 'Mentor', avatar_initials: 'JM', role: 'mentor', job_title: 'Senior Mentor' },
        { id: 'mentee-001', first_name: 'Sarah', last_name: 'Khumalo', avatar_initials: 'SK', role: 'mentee', job_title: 'Data Analyst' },
        { id: 'mentee-002', first_name: 'Thabo', last_name: 'Molefe', avatar_initials: 'TM', role: 'mentee', job_title: 'Project Manager' },
        { id: 'mentee-003', first_name: 'Lindiwe', last_name: 'Mthembu', avatar_initials: 'LM', role: 'mentee', job_title: 'Entrepreneur' }
    ];
    
    allMessages = [
        {
            id: 'msg-001',
            conversation_id: 'conv-001',
            sender_id: 'mentee-001',
            recipient_id: 'mentor-001',
            message_text: 'Hi John! Just wanted to say thank you for the amazing session yesterday.',
            message_type: 'text',
            is_read: false,
            is_ai_suggested: false,
            sent_at: '2025-12-05T05:30:00Z'
        },
        {
            id: 'msg-002',
            conversation_id: 'conv-001',
            sender_id: 'mentor-001',
            recipient_id: 'mentee-001',
            message_text: "That's wonderful to hear, Sarah! You've made tremendous progress.",
            message_type: 'text',
            is_read: true,
            is_ai_suggested: false,
            sent_at: '2025-12-05T06:00:00Z'
        }
    ];
    
    groupConversations();
}

// Modal functions
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

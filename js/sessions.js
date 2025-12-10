// Sessions JavaScript - Session logging and tracking

let sessions = [];
let users = [];

// Initialize
document.addEventListener('DOMContentLoaded', async function() {
    await loadData();
    renderSessions();
    renderStats();
    populateMenteeDropdown();
});

// Load data
async function loadData() {
    try {
        const [sessionsRes, usersRes] = await Promise.all([
            fetch('tables/sessions?limit=100&sort=-session_date'),
            fetch('tables/users?limit=100')
        ]);
        
        const sessionsData = await sessionsRes.json();
        const usersData = await usersRes.json();
        
        sessions = sessionsData.data || [];
        users = usersData.data || [];
        
        console.log('Loaded:', sessions.length, 'sessions');
    } catch (error) {
        console.error('Error loading data:', error);
    }
}

// Render sessions
function renderSessions() {
    const container = document.getElementById('sessionsContainer');
    
    if (sessions.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📝</div>
                <h3>No sessions logged yet</h3>
                <p>Start logging your mentorship sessions</p>
                <button class="btn btn-primary" onclick="openModal('logSessionModal')">Log First Session</button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = sessions.map(session => {
        const mentee = users.find(u => u.id === session.mentee_id);
        const menteeName = mentee ? `${mentee.first_name} ${mentee.last_name}` : 'Unknown';
        const date = new Date(session.session_date);
        const statusClass = session.status === 'completed' ? 'completed' : session.status === 'cancelled' ? 'cancelled' : '';
        
        return `
            <div class="session-card ${statusClass}">
                <div class="session-header">
                    <div>
                        <h3 style="margin: 0 0 8px 0;">${menteeName}</h3>
                        <p style="margin: 0; color: #666;">
                            📅 ${date.toLocaleDateString()} at ${date.toLocaleTimeString('en-ZA', {hour: '2-digit', minute: '2-digit'})}
                        </p>
                    </div>
                    <span class="badge ${session.status === 'completed' ? 'badge-success' : ''}">${formatStatus(session.status)}</span>
                </div>
                
                <div class="session-meta">
                    <div class="meta-item">
                        <div class="meta-label">Duration</div>
                        <div class="meta-value">${session.duration_minutes} min</div>
                    </div>
                    <div class="meta-item">
                        <div class="meta-label">Type</div>
                        <div class="meta-value">${getMeetingIcon(session.session_type)} ${session.meeting_platform || session.session_type}</div>
                    </div>
                    <div class="meta-item">
                        <div class="meta-label">CPD Hours</div>
                        <div class="meta-value">${session.cpd_hours || 0}</div>
                    </div>
                </div>
                
                ${session.agenda ? `
                    <div style="margin: 12px 0;">
                        <strong>Agenda:</strong>
                        <p style="margin: 4px 0; color: #666;">${session.agenda}</p>
                    </div>
                ` : ''}
                
                ${session.notes ? `
                    <div class="notes-section">
                        <strong>📝 Session Notes:</strong>
                        <p style="margin: 8px 0 0 0;">${session.notes}</p>
                    </div>
                ` : ''}
                
                ${session.action_items ? `
                    <div style="margin: 12px 0;">
                        <strong>✓ Action Items:</strong>
                        <p style="margin: 4px 0; color: #666; white-space: pre-line;">${session.action_items}</p>
                    </div>
                ` : ''}
                
                ${session.topics_discussed && session.topics_discussed.length > 0 ? `
                    <div style="margin: 12px 0;">
                        <strong>Topics:</strong>
                        ${session.topics_discussed.map(topic => `<span class="badge" style="margin: 4px 4px 0 0;">${topic}</span>`).join('')}
                    </div>
                ` : ''}
                
                ${session.rating_mentee ? `
                    <div style="margin-top: 16px;">
                        <strong>Mentee Performance:</strong>
                        ${renderStars(session.rating_mentee)}
                    </div>
                ` : ''}
                
                ${session.status === 'completed' && session.mentor_reflection ? `
                    <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid #e0e0e0;">
                        <strong>🤔 Mentor Reflection:</strong>
                        <p style="margin: 8px 0 0 0; font-style: italic; color: #666;">${session.mentor_reflection}</p>
                    </div>
                ` : ''}
                
                ${session.status === 'completed' ? `
                    <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid #e0e0e0; display: flex; gap: 8px;">
                        <button class="btn btn-ghost btn-sm" onclick="editSession('${session.id}')">Edit</button>
                        <button class="btn btn-ghost btn-sm" onclick="viewFullSession('${session.id}')">View Full Details</button>
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');
}

// Render stats
function renderStats() {
    const completed = sessions.filter(s => s.status === 'completed');
    const totalCPD = completed.reduce((sum, s) => sum + (s.cpd_hours || 0), 0);
    const ratingsArr = completed.filter(s => s.rating_mentee).map(s => s.rating_mentee);
    const avgRating = ratingsArr.length > 0 ? (ratingsArr.reduce((a, b) => a + b, 0) / ratingsArr.length).toFixed(1) : 0;
    
    document.getElementById('totalSessions').textContent = completed.length;
    document.getElementById('totalCPD').textContent = totalCPD.toFixed(1);
    document.getElementById('avgRating').textContent = avgRating;
}

// Log new session
async function logSession() {
    const menteeId = document.getElementById('sessionMenteeLog').value;
    const dateTime = document.getElementById('sessionDateLog').value;
    const duration = parseInt(document.getElementById('sessionDurationLog').value);
    const topics = document.getElementById('sessionTopics').value;
    const notes = document.getElementById('sessionNotes').value;
    const actions = document.getElementById('sessionActions').value;
    const reflection = document.getElementById('sessionReflection').value;
    const rating = parseInt(document.getElementById('menteeRatingValue').value);
    
    if (!menteeId || !dateTime || !notes) {
        alert('Please fill in required fields (Mentee, Date, Notes)');
        return;
    }
    
    const newSession = {
        relationship_id: 'rel-001',
        mentor_id: 'mentor-001',
        mentee_id: menteeId,
        session_date: new Date(dateTime).toISOString(),
        duration_minutes: duration,
        session_type: 'video',
        status: 'completed',
        meeting_platform: 'zoom',
        notes: notes,
        action_items: actions,
        mentor_reflection: reflection,
        topics_discussed: topics ? topics.split(',').map(t => t.trim()) : [],
        rating_mentee: rating > 0 ? rating : null,
        cpd_hours: duration / 60
    };
    
    try {
        const response = await fetch('tables/sessions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newSession)
        });
        
        const savedSession = await response.json();
        sessions.unshift(savedSession);
        
        renderSessions();
        renderStats();
        closeModal('logSessionModal');
        
        alert('Session logged successfully!');
        
        // Reset form
        document.getElementById('sessionNotes').value = '';
        document.getElementById('sessionActions').value = '';
        document.getElementById('sessionReflection').value = '';
        document.getElementById('menteeRatingValue').value = '0';
        resetRatingStars();
    } catch (error) {
        console.error('Error logging session:', error);
        alert('Failed to log session. Please try again.');
    }
}

// Rate mentee
function rateMentee(rating) {
    document.getElementById('menteeRatingValue').value = rating;
    const stars = document.querySelectorAll('#menteeRating .star');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.textContent = '★';
            star.classList.add('filled');
        } else {
            star.textContent = '☆';
            star.classList.remove('filled');
        }
    });
}

function resetRatingStars() {
    const stars = document.querySelectorAll('#menteeRating .star');
    stars.forEach(star => {
        star.textContent = '☆';
        star.classList.remove('filled');
    });
}

// Helper functions
function renderStars(rating) {
    let html = '';
    for (let i = 0; i < 5; i++) {
        html += i < rating ? '★' : '☆';
    }
    return `<span style="color: #FFC107; font-size: 18px;">${html}</span>`;
}

function getMeetingIcon(type) {
    const icons = {
        'video': '📹',
        'in-person': '🤝',
        'phone': '📞',
        'chat': '💬'
    };
    return icons[type] || '📅';
}

function formatStatus(status) {
    return status.charAt(0).toUpperCase() + status.slice(1);
}

function populateMenteeDropdown() {
    const select = document.getElementById('sessionMenteeLog');
    const mentees = users.filter(u => u.role === 'mentee');
    
    mentees.forEach(mentee => {
        const option = document.createElement('option');
        option.value = mentee.id;
        option.textContent = `${mentee.first_name} ${mentee.last_name}`;
        select.appendChild(option);
    });
    
    // Set default datetime to now
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    document.getElementById('sessionDateLog').value = now.toISOString().slice(0, 16);
}

function editSession(sessionId) {
    alert('Edit functionality coming soon');
}

function viewFullSession(sessionId) {
    alert('Full session details modal coming soon');
}

function exportSessions() {
    alert('Export functionality coming soon');
}

function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

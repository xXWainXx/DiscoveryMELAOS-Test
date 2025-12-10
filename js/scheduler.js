// Scheduler JavaScript - Calendar and session management

let currentDate = new Date();
let sessions = [];
let users = [];

// Initialize
document.addEventListener('DOMContentLoaded', async function() {
    await loadData();
    renderCalendar();
    renderUpcomingSessions();
    populateMenteeDropdown();
});

// Load data from API
async function loadData() {
    try {
        const [sessionsRes, usersRes] = await Promise.all([
            fetch('tables/sessions?limit=100'),
            fetch('tables/users?limit=100')
        ]);
        
        const sessionsData = await sessionsRes.json();
        const usersData = await usersRes.json();
        
        sessions = sessionsData.data || [];
        users = usersData.data || [];
        
        console.log('Loaded:', sessions.length, 'sessions');
    } catch (error) {
        console.error('Error loading data:', error);
        useFallbackData();
    }
}

// Render calendar
function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    // Update header
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    document.getElementById('calendarMonth').textContent = `${monthNames[month]} ${year}`;
    
    // Get first day of month and total days
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    
    // Build calendar HTML
    let html = '';
    
    // Day headers
    const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayHeaders.forEach(day => {
        html += `<div class="calendar-day-header">${day}</div>`;
    });
    
    // Previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
        const day = daysInPrevMonth - i;
        html += `<div class="calendar-day other-month"><div class="day-number">${day}</div></div>`;
    }
    
    // Current month days
    const today = new Date();
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const isToday = date.toDateString() === today.toDateString();
        const dayEvents = getEventsForDate(date);
        
        html += `
            <div class="calendar-day ${isToday ? 'today' : ''}" onclick="selectDate('${date.toISOString()}')">
                <div class="day-number">${day}</div>
                ${dayEvents.map(event => `
                    <div class="day-event event-${event.session_type}">
                        ${formatTime(event.session_date)} - ${event.mentee_name}
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    // Next month days
    const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;
    const remainingCells = totalCells - (firstDay + daysInMonth);
    for (let day = 1; day <= remainingCells; day++) {
        html += `<div class="calendar-day other-month"><div class="day-number">${day}</div></div>`;
    }
    
    document.getElementById('calendar').innerHTML = html;
}

// Get events for a specific date
function getEventsForDate(date) {
    return sessions.filter(session => {
        const sessionDate = new Date(session.session_date);
        return sessionDate.toDateString() === date.toDateString();
    }).map(session => {
        const mentee = users.find(u => u.id === session.mentee_id);
        return {
            ...session,
            mentee_name: mentee ? `${mentee.first_name} ${mentee.last_name}` : 'Unknown'
        };
    });
}

// Render upcoming sessions
function renderUpcomingSessions() {
    const now = new Date();
    const upcoming = sessions
        .filter(s => new Date(s.session_date) > now && s.status === 'scheduled')
        .sort((a, b) => new Date(a.session_date) - new Date(b.session_date))
        .slice(0, 5);
    
    const container = document.getElementById('upcomingSessions');
    
    if (upcoming.length === 0) {
        container.innerHTML = '<p class="text-muted">No upcoming sessions</p>';
        return;
    }
    
    container.innerHTML = upcoming.map(session => {
        const mentee = users.find(u => u.id === session.mentee_id);
        const menteeName = mentee ? `${mentee.first_name} ${mentee.last_name}` : 'Unknown';
        const date = new Date(session.session_date);
        const timeUntil = getTimeUntil(date);
        
        return `
            <div class="session-card">
                <div class="session-time">${timeUntil}</div>
                <h4 style="margin: 0 0 8px 0;">${menteeName}</h4>
                <p style="margin: 0; font-size: 14px; color: #666;">
                    📅 ${date.toLocaleDateString()} at ${formatTime(session.session_date)}<br>
                    ⏱️ ${session.duration_minutes} minutes<br>
                    ${getMeetingIcon(session.session_type)} ${session.meeting_platform || session.session_type}
                </p>
                ${session.agenda ? `<p style="margin: 8px 0 0 0; font-size: 13px; color: #888;">${session.agenda}</p>` : ''}
                <div class="session-actions">
                    <button class="btn btn-primary btn-sm" onclick="joinSession('${session.id}')">Join Meeting</button>
                    <button class="btn btn-ghost btn-sm" onclick="rescheduleSession('${session.id}')">Reschedule</button>
                    <button class="btn btn-ghost btn-sm" onclick="cancelSession('${session.id}')">Cancel</button>
                </div>
            </div>
        `;
    }).join('');
}

// Calendar navigation
function previousMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
}

function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
}

function today() {
    currentDate = new Date();
    renderCalendar();
}

// Schedule new session
async function scheduleNewSession() {
    const menteeId = document.getElementById('sessionMentee').value;
    const dateTime = document.getElementById('sessionDateTime').value;
    const duration = parseInt(document.getElementById('sessionDuration').value);
    const sessionType = document.getElementById('sessionType').value;
    const platform = document.getElementById('sessionPlatform').value;
    const agenda = document.getElementById('sessionAgenda').value;
    
    if (!menteeId || !dateTime) {
        alert('Please fill in all required fields');
        return;
    }
    
    const newSession = {
        relationship_id: 'rel-001', // This should be looked up
        mentor_id: 'mentor-001',
        mentee_id: menteeId,
        session_date: new Date(dateTime).toISOString(),
        duration_minutes: duration,
        session_type: sessionType,
        status: 'scheduled',
        meeting_platform: platform,
        meeting_url: generateMeetingUrl(platform),
        agenda: agenda,
        cpd_hours: duration / 60
    };
    
    try {
        const response = await fetch('tables/sessions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newSession)
        });
        
        const savedSession = await response.json();
        sessions.push(savedSession);
        
        renderCalendar();
        renderUpcomingSessions();
        closeModal('newSessionModal');
        
        alert('Session scheduled successfully!');
    } catch (error) {
        console.error('Error scheduling session:', error);
        alert('Failed to schedule session. Please try again.');
    }
}

// Join session
function joinSession(sessionId) {
    const session = sessions.find(s => s.id === sessionId);
    if (session && session.meeting_url) {
        window.open(session.meeting_url, '_blank');
    } else {
        alert('Meeting link not available');
    }
}

// Reschedule session
function rescheduleSession(sessionId) {
    alert('Reschedule functionality coming soon');
}

// Cancel session
async function cancelSession(sessionId) {
    if (!confirm('Are you sure you want to cancel this session?')) return;
    
    try {
        await fetch(`tables/sessions/${sessionId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: 'cancelled' })
        });
        
        const session = sessions.find(s => s.id === sessionId);
        if (session) session.status = 'cancelled';
        
        renderCalendar();
        renderUpcomingSessions();
        
        alert('Session cancelled');
    } catch (error) {
        console.error('Error cancelling session:', error);
        alert('Failed to cancel session');
    }
}

// Populate mentee dropdown
function populateMenteeDropdown() {
    const select = document.getElementById('sessionMentee');
    const mentees = users.filter(u => u.role === 'mentee');
    
    mentees.forEach(mentee => {
        const option = document.createElement('option');
        option.value = mentee.id;
        option.textContent = `${mentee.first_name} ${mentee.last_name}`;
        select.appendChild(option);
    });
}

// Helper functions
function formatTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' });
}

function getTimeUntil(date) {
    const now = new Date();
    const diff = date - now;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) return 'Starting soon';
    if (hours < 24) return `In ${hours} hours`;
    const days = Math.floor(hours / 24);
    return `In ${days} days`;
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

function generateMeetingUrl(platform) {
    const urls = {
        'zoom': 'https://zoom.us/j/123456789',
        'teams': 'https://teams.microsoft.com/l/meetup-join/...',
        'meet': 'https://meet.google.com/abc-defg-hij'
    };
    return urls[platform] || '#';
}

function selectDate(dateString) {
    const date = new Date(dateString);
    document.getElementById('sessionDateTime').value = date.toISOString().slice(0, 16);
    openModal('newSessionModal');
}

function useFallbackData() {
    users = [
        { id: 'mentee-001', first_name: 'Sarah', last_name: 'Khumalo', role: 'mentee' },
        { id: 'mentee-002', first_name: 'Thabo', last_name: 'Molefe', role: 'mentee' }
    ];
    sessions = [
        {
            id: 'session-001',
            mentee_id: 'mentee-001',
            session_date: '2025-12-05T14:00:00Z',
            duration_minutes: 60,
            session_type: 'video',
            status: 'scheduled',
            meeting_platform: 'zoom',
            meeting_url: 'https://zoom.us/j/123456789'
        }
    ];
}

function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

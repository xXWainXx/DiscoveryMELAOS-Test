// Goals JavaScript - SMART goal tracking with API integration

let goals = [];
let users = [];
let currentFilter = 'all';
let selectedGoal = null;

// Initialize
document.addEventListener('DOMContentLoaded', async function() {
    await loadData();
    renderStats();
    renderGoals();
    renderAISuggestions();
    populateMenteeDropdown();
});

// Load data from API
async function loadData() {
    try {
        const [goalsRes, usersRes] = await Promise.all([
            fetch('tables/goals?limit=100&sort=-created_date'),
            fetch('tables/users?limit=100')
        ]);
        
        const goalsData = await goalsRes.json();
        const usersData = await usersRes.json();
        
        goals = goalsData.data || [];
        users = usersData.data || [];
        
        console.log('Loaded:', goals.length, 'goals');
    } catch (error) {
        console.error('Error loading data:', error);
        useFallbackData();
    }
}

// Render statistics
function renderStats() {
    const total = goals.length;
    const completed = goals.filter(g => g.status === 'completed').length;
    const rate = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    document.getElementById('totalGoals').textContent = total;
    document.getElementById('completedGoals').textContent = completed;
    document.getElementById('completionRate').textContent = rate + '%';
}

// Render goals
function renderGoals() {
    const container = document.getElementById('goalsContainer');
    
    let filteredGoals = goals;
    if (currentFilter !== 'all') {
        filteredGoals = goals.filter(g => g.status === currentFilter);
    }
    
    if (filteredGoals.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🎯</div>
                <h3>No goals yet</h3>
                <p>Create your first SMART goal to get started</p>
                <button class="btn btn-primary" onclick="openModal('newGoalModal')">Create Goal</button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filteredGoals.map(goal => {
        const mentee = users.find(u => u.id === goal.mentee_id);
        const menteeName = mentee ? `${mentee.first_name} ${mentee.last_name}` : 'Unknown';
        const statusClass = goal.status === 'completed' ? 'completed' : goal.status === 'at-risk' ? 'at-risk' : '';
        const statusIcon = getStatusIcon(goal.status);
        const categoryClass = `cat-${goal.category}`;
        const deadline = goal.time_bound ? new Date(goal.time_bound).toLocaleDateString() : 'No deadline';
        
        return `
            <div class="goal-card ${statusClass}">
                <div class="goal-header">
                    <div>
                        <span class="goal-category ${categoryClass}">${goal.category}</span>
                        <h3 style="margin: 8px 0;">${goal.goal_title}</h3>
                        <p style="margin: 0; color: #666;">👤 ${menteeName} • 📅 ${deadline}</p>
                    </div>
                    <div style="text-align: right;">
                        <span class="badge" style="font-size: 14px;">${statusIcon} ${formatStatus(goal.status)}</span>
                        <br>
                        <span class="badge badge-${goal.priority}" style="margin-top: 8px;">${goal.priority}</span>
                    </div>
                </div>
                
                <p style="margin: 16px 0; color: #555;">${truncate(goal.goal_description || goal.specific, 150)}</p>
                
                <!-- Progress Bar -->
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                    <span style="font-size: 14px; font-weight: 600;">Progress</span>
                    <span style="font-size: 14px; color: #00B5AD; font-weight: 600;">${goal.progress_percentage}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${goal.progress_percentage}%"></div>
                </div>
                
                <!-- SMART Criteria -->
                ${goal.is_smart ? `
                    <div class="smart-criteria">
                        <div class="smart-item ${goal.specific ? 'complete' : ''}">
                            <strong>S</strong><br><small>Specific</small>
                        </div>
                        <div class="smart-item ${goal.measurable ? 'complete' : ''}">
                            <strong>M</strong><br><small>Measurable</small>
                        </div>
                        <div class="smart-item ${goal.achievable ? 'complete' : ''}">
                            <strong>A</strong><br><small>Achievable</small>
                        </div>
                        <div class="smart-item ${goal.relevant ? 'complete' : ''}">
                            <strong>R</strong><br><small>Relevant</small>
                        </div>
                        <div class="smart-item ${goal.time_bound ? 'complete' : ''}">
                            <strong>T</strong><br><small>Time-Bound</small>
                        </div>
                    </div>
                ` : ''}
                
                <!-- AI Suggestions -->
                ${goal.ai_suggestions ? `
                    <div class="ai-suggestion-card" style="margin-top: 12px;">
                        <strong>🤖 AI Suggestion:</strong><br>
                        <small>${goal.ai_suggestions}</small>
                    </div>
                ` : ''}
                
                <!-- Actions -->
                <div class="goal-actions">
                    <button class="btn btn-primary btn-sm" onclick="viewGoalDetail('${goal.id}')">View Details</button>
                    <button class="btn btn-ghost btn-sm" onclick="updateProgress('${goal.id}')">Update Progress</button>
                    ${goal.status !== 'completed' ? `
                        <button class="btn btn-ghost btn-sm" onclick="markComplete('${goal.id}')">✓ Complete</button>
                    ` : `
                        <button class="btn btn-accent btn-sm" onclick="window.location.href='credentials.html?goal=${goal.id}'">Issue Credential</button>
                    `}
                </div>
            </div>
        `;
    }).join('');
}

// Render AI suggestions
function renderAISuggestions() {
    const container = document.getElementById('aiSuggestions');
    
    const suggestions = [
        {
            icon: '🎯',
            title: 'Goal at Risk',
            message: 'Lindiwe hasn\'t checked in for 14 days. Consider scheduling a check-in session.',
            action: () => window.location.href = 'scheduler.html?mentee=mentee-003'
        },
        {
            icon: '🏆',
            title: 'Credential Opportunity',
            message: 'Sarah completed her presentation goal. Issue a Public Speaking credential!',
            action: () => window.location.href = 'credentials.html?mentee=mentee-001'
        },
        {
            icon: '💡',
            title: 'Goal Suggestion',
            message: 'Thabo is excelling at time management. Suggest a goal on team leadership.',
            action: () => openModal('newGoalModal')
        }
    ];
    
    container.innerHTML = suggestions.map(s => `
        <div class="ai-suggestion-card" style="cursor: pointer;" onclick="(${s.action})()">
            <div style="font-size: 20px; margin-bottom: 8px;">${s.icon}</div>
            <strong>${s.title}</strong>
            <p style="margin: 8px 0 0 0; font-size: 13px;">${s.message}</p>
        </div>
    `).join('');
}

// Filter goals
function filterGoals(status) {
    currentFilter = status;
    
    // Update active tab
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
    
    renderGoals();
}

// Create new goal
async function createGoal() {
    const menteeId = document.getElementById('goalMentee').value;
    const title = document.getElementById('goalTitle').value;
    const category = document.getElementById('goalCategory').value;
    const priority = document.getElementById('goalPriority').value;
    const specific = document.getElementById('goalSpecific').value;
    const measurable = document.getElementById('goalMeasurable').value;
    const achievable = document.getElementById('goalAchievable').value;
    const relevant = document.getElementById('goalRelevant').value;
    const deadline = document.getElementById('goalDeadline').value;
    
    if (!menteeId || !title || !specific) {
        alert('Please fill in all required fields');
        return;
    }
    
    const newGoal = {
        relationship_id: 'rel-001', // Should be looked up
        mentee_id: menteeId,
        mentor_id: 'mentor-001',
        goal_title: title,
        goal_description: specific,
        category: category,
        priority: priority,
        is_smart: true,
        specific: specific,
        measurable: measurable,
        achievable: achievable,
        relevant: relevant,
        time_bound: deadline ? new Date(deadline).toISOString() : null,
        status: 'not-started',
        progress_percentage: 0,
        milestones: [],
        created_date: new Date().toISOString()
    };
    
    try {
        const response = await fetch('tables/goals', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newGoal)
        });
        
        const savedGoal = await response.json();
        goals.unshift(savedGoal);
        
        renderStats();
        renderGoals();
        closeModal('newGoalModal');
        
        alert('Goal created successfully!');
    } catch (error) {
        console.error('Error creating goal:', error);
        alert('Failed to create goal. Please try again.');
    }
}

// View goal detail
function viewGoalDetail(goalId) {
    selectedGoal = goals.find(g => g.id === goalId);
    if (!selectedGoal) return;
    
    const mentee = users.find(u => u.id === selectedGoal.mentee_id);
    const menteeName = mentee ? `${mentee.first_name} ${mentee.last_name}` : 'Unknown';
    
    document.getElementById('detailGoalTitle').textContent = selectedGoal.goal_title;
    document.getElementById('goalDetailContent').innerHTML = `
        <div style="margin-bottom: 16px;">
            <strong>Mentee:</strong> ${menteeName}<br>
            <strong>Category:</strong> ${selectedGoal.category}<br>
            <strong>Priority:</strong> ${selectedGoal.priority}<br>
            <strong>Status:</strong> ${formatStatus(selectedGoal.status)}<br>
            <strong>Progress:</strong> ${selectedGoal.progress_percentage}%<br>
            <strong>Deadline:</strong> ${selectedGoal.time_bound ? new Date(selectedGoal.time_bound).toLocaleDateString() : 'No deadline'}
        </div>
        
        <h4>SMART Criteria</h4>
        <div style="margin-bottom: 16px;">
            <p><strong>Specific:</strong> ${selectedGoal.specific || 'Not defined'}</p>
            <p><strong>Measurable:</strong> ${selectedGoal.measurable || 'Not defined'}</p>
            <p><strong>Achievable:</strong> ${selectedGoal.achievable || 'Not defined'}</p>
            <p><strong>Relevant:</strong> ${selectedGoal.relevant || 'Not defined'}</p>
        </div>
        
        ${selectedGoal.ai_suggestions ? `
            <div class="ai-suggestion-card">
                <strong>🤖 AI Suggestions:</strong><br>
                ${selectedGoal.ai_suggestions}
            </div>
        ` : ''}
    `;
    
    openModal('goalDetailModal');
}

// Update progress
async function updateProgress(goalId) {
    const newProgress = prompt('Enter new progress percentage (0-100):');
    if (newProgress === null) return;
    
    const progress = parseInt(newProgress);
    if (isNaN(progress) || progress < 0 || progress > 100) {
        alert('Please enter a valid number between 0 and 100');
        return;
    }
    
    try {
        await fetch(`tables/goals/${goalId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                progress_percentage: progress,
                status: progress === 100 ? 'completed' : progress > 0 ? 'in-progress' : 'not-started'
            })
        });
        
        const goal = goals.find(g => g.id === goalId);
        if (goal) {
            goal.progress_percentage = progress;
            goal.status = progress === 100 ? 'completed' : progress > 0 ? 'in-progress' : 'not-started';
        }
        
        renderStats();
        renderGoals();
    } catch (error) {
        console.error('Error updating progress:', error);
        alert('Failed to update progress');
    }
}

// Mark goal complete
async function markComplete(goalId) {
    if (!confirm('Mark this goal as completed?')) return;
    
    try {
        await fetch(`tables/goals/${goalId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                status: 'completed',
                progress_percentage: 100,
                completed_date: new Date().toISOString()
            })
        });
        
        const goal = goals.find(g => g.id === goalId);
        if (goal) {
            goal.status = 'completed';
            goal.progress_percentage = 100;
            goal.completed_date = new Date().toISOString();
        }
        
        renderStats();
        renderGoals();
        
        alert('🎉 Goal marked as complete! Consider issuing a credential.');
    } catch (error) {
        console.error('Error completing goal:', error);
        alert('Failed to complete goal');
    }
}

// Mark selected goal complete (from modal)
function markGoalComplete() {
    if (selectedGoal) {
        markComplete(selectedGoal.id);
        closeModal('goalDetailModal');
    }
}

// Populate mentee dropdown
function populateMenteeDropdown() {
    const select = document.getElementById('goalMentee');
    const mentees = users.filter(u => u.role === 'mentee');
    
    mentees.forEach(mentee => {
        const option = document.createElement('option');
        option.value = mentee.id;
        option.textContent = `${mentee.first_name} ${mentee.last_name}`;
        select.appendChild(option);
    });
}

// Helper functions
function getStatusIcon(status) {
    const icons = {
        'not-started': '⭕',
        'in-progress': '🔄',
        'completed': '✅',
        'at-risk': '⚠️',
        'abandoned': '❌'
    };
    return icons[status] || '•';
}

function formatStatus(status) {
    return status.split('-').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

function truncate(str, length) {
    if (!str) return '';
    return str.length > length ? str.substring(0, length) + '...' : str;
}

function useFallbackData() {
    users = [
        { id: 'mentee-001', first_name: 'Sarah', last_name: 'Khumalo', role: 'mentee' },
        { id: 'mentee-002', first_name: 'Thabo', last_name: 'Molefe', role: 'mentee' }
    ];
    goals = [
        {
            id: 'goal-001',
            mentee_id: 'mentee-001',
            goal_title: 'Present to Executive Team',
            category: 'skills',
            priority: 'high',
            status: 'completed',
            progress_percentage: 100,
            is_smart: true,
            specific: 'Deliver presentation to exec team',
            time_bound: '2025-12-04'
        }
    ];
}

function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

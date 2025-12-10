// Settings JavaScript

let settings = {};

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadSettings();
});

// Load settings
function loadSettings() {
    // In a real app, this would load from API
    settings = {
        email_notifications: true,
        session_reminders: true,
        goal_notifications: true,
        message_notifications: true,
        profile_visible: true,
        credentials_public: true,
        show_in_library: true,
        ai_enabled: true,
        language: 'en',
        timezone: 'Africa/Johannesburg'
    };
    
    console.log('Settings loaded:', settings);
}

// Save individual setting
function saveSetting(key, value) {
    settings[key] = value;
    
    console.log(`Setting saved: ${key} = ${value}`);
    
    // Show confirmation toast
    showToast(`✓ ${formatSettingName(key)} updated`);
    
    // In a real app, this would save to API
    // await fetch('tables/user_settings', { method: 'PATCH', body: JSON.stringify({[key]: value}) });
}

// Change password
function changePassword() {
    const current = document.getElementById('currentPassword').value;
    const newPass = document.getElementById('newPassword').value;
    const confirm = document.getElementById('confirmPassword').value;
    
    if (!current || !newPass || !confirm) {
        alert('Please fill in all password fields');
        return;
    }
    
    if (newPass !== confirm) {
        alert('New passwords do not match');
        return;
    }
    
    if (newPass.length < 8) {
        alert('Password must be at least 8 characters');
        return;
    }
    
    // In a real app, this would call the API
    alert('✓ Password changed successfully!');
    closeModal('changePasswordModal');
    
    // Clear fields
    document.getElementById('currentPassword').value = '';
    document.getElementById('newPassword').value = '';
    document.getElementById('confirmPassword').value = '';
}

// Download data
function downloadData() {
    if (confirm('Download all your data as a JSON file?')) {
        // In a real app, this would call the API
        const data = {
            user: { id: 'mentor-001', name: 'John Mentor' },
            sessions: [],
            goals: [],
            credentials: [],
            messages: []
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'discovery-melaos-data.json';
        a.click();
        
        showToast('✓ Data export started');
    }
}

// Delete account
function deleteAccount() {
    const confirmation = prompt('This action is permanent and cannot be undone.\n\nType "DELETE MY ACCOUNT" to confirm:');
    
    if (confirmation === 'DELETE MY ACCOUNT') {
        alert('⚠️ Account deletion request submitted. You will be contacted within 24 hours for final confirmation.');
        // In a real app, this would flag the account for deletion
    } else if (confirmation !== null) {
        alert('Account deletion cancelled. Confirmation text did not match.');
    }
}

// Helper functions
function formatSettingName(key) {
    return key.split('_').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

function showToast(message) {
    // Simple toast notification
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: #00B5AD;
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
    .btn-danger {
        background: #F44336;
        color: white;
        border: none;
    }
    .btn-danger:hover {
        background: #D32F2F;
    }
`;
document.head.appendChild(style);

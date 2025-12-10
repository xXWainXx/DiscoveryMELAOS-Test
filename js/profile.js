// Profile JavaScript

let isEditMode = false;
let currentUser = null;

// Initialize
document.addEventListener('DOMContentLoaded', async function() {
    await loadProfile();
});

// Load profile data
async function loadProfile() {
    try {
        const response = await fetch('tables/users/mentor-001');
        currentUser = await response.json();
        
        populateProfile(currentUser);
    } catch (error) {
        console.error('Error loading profile:', error);
        useFallbackData();
    }
}

// Populate profile fields
function populateProfile(user) {
    document.getElementById('profileAvatar').textContent = user.avatar_initials || 'JM';
    document.getElementById('profileName').textContent = `${user.first_name} ${user.last_name}`;
    document.getElementById('profileTitle').textContent = user.job_title || '';
    document.getElementById('profileOrg').textContent = user.organization || '';
    document.getElementById('credibilityScore').textContent = user.credibility_score || 0;
    document.getElementById('totalCredentials').textContent = user.credentials_earned || 0;
    document.getElementById('cpdHours').textContent = user.cpd_hours || 0;
    
    document.getElementById('email').textContent = user.email || '';
    document.getElementById('phone').textContent = user.phone || '';
    document.getElementById('jobTitle').textContent = user.job_title || '';
    document.getElementById('department').textContent = user.department || '';
    document.getElementById('organization').textContent = user.organization || '';
    document.getElementById('timezone').textContent = user.timezone || '';
    document.getElementById('bio').textContent = user.bio || '';
    document.getElementById('linkedin').textContent = user.linkedin_url || '';
}

// Toggle edit mode
function toggleEditMode() {
    isEditMode = !isEditMode;
    
    const editBtn = document.getElementById('editBtn');
    const editActions = document.getElementById('editActions');
    const editableFields = document.querySelectorAll('[contenteditable]');
    
    if (isEditMode) {
        editBtn.textContent = 'Cancel Edit';
        editActions.style.display = 'block';
        editableFields.forEach(field => {
            field.setAttribute('contenteditable', 'true');
            field.style.border = '1px solid #00B5AD';
            field.style.padding = '8px';
            field.style.borderRadius = '4px';
        });
    } else {
        editBtn.textContent = 'Edit Profile';
        editActions.style.display = 'none';
        editableFields.forEach(field => {
            field.setAttribute('contenteditable', 'false');
            field.style.border = 'none';
            field.style.padding = '0';
        });
        
        // Reload original data
        populateProfile(currentUser);
    }
}

// Save profile
async function saveProfile() {
    const updatedUser = {
        phone: document.getElementById('phone').textContent,
        job_title: document.getElementById('jobTitle').textContent,
        department: document.getElementById('department').textContent,
        organization: document.getElementById('organization').textContent,
        timezone: document.getElementById('timezone').textContent,
        bio: document.getElementById('bio').textContent,
        linkedin_url: document.getElementById('linkedin').textContent
    };
    
    try {
        const response = await fetch('tables/users/mentor-001', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedUser)
        });
        
        const savedUser = await response.json();
        currentUser = savedUser;
        
        alert('✅ Profile updated successfully!');
        toggleEditMode();
    } catch (error) {
        console.error('Error saving profile:', error);
        alert('❌ Failed to save profile. Please try again.');
    }
}

// Cancel edit
function cancelEdit() {
    toggleEditMode();
}

// Fallback data
function useFallbackData() {
    currentUser = {
        id: 'mentor-001',
        first_name: 'John',
        last_name: 'Mentor',
        avatar_initials: 'JM',
        email: 'john.mentor@discovery.co.za',
        phone: '+27 82 123 4567',
        job_title: 'Senior Business Advisor',
        department: 'Business Development',
        organization: 'Discovery Bank',
        timezone: 'Africa/Johannesburg',
        bio: '20+ years experience in financial services and business growth. Passionate about developing the next generation of leaders.',
        linkedin_url: 'linkedin.com/in/johnmentor',
        credibility_score: 847,
        credentials_earned: 24,
        cpd_hours: 38.5
    };
    
    populateProfile(currentUser);
}

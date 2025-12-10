// Dashboard JavaScript - Demo Data & Interactions

// Demo Data
const demoData = {
    currentUser: {
        id: 'mentor-001',
        name: 'John Mentor',
        role: 'mentor',
        title: 'Senior Mentor',
        organization: 'Discovery Bank',
        avatar: 'JM',
        credibilityScore: 847,
        credentialsEarned: 24,
        cpdHours: 38.5
    },
    
    mentees: [
        {
            id: 'mentee-001',
            name: 'Sarah Khumalo',
            avatar: 'SK',
            role: 'Data Analyst',
            cohort: 'Cohort 1',
            status: 'thriving',
            sessions: { completed: 8, total: 12 },
            goals: { completed: 5, total: 7 },
            engagement: 95,
            lastActivity: '2 hours ago',
            recentGoal: 'Present to Exec Team',
            aiSuggestion: 'Public Speaking (Intermediate)'
        },
        {
            id: 'mentee-002',
            name: 'Thabo Molefe',
            avatar: 'TM',
            role: 'Project Manager',
            cohort: 'Cohort 1',
            status: 'on-track',
            sessions: { completed: 6, total: 12 },
            goals: { completed: 3, total: 5 },
            engagement: 88,
            lastActivity: '3 days ago',
            currentGoal: 'Master Time Blocking'
        },
        {
            id: 'mentee-003',
            name: 'Lindiwe Mthembu',
            avatar: 'LM',
            role: 'Entrepreneur',
            cohort: 'Cohort 2',
            status: 'at-risk',
            sessions: { completed: 2, total: 12 },
            goals: { completed: 1, total: 4 },
            engagement: 62,
            lastActivity: '14 days ago',
            warning: 'No contact in 14 days'
        }
    ],
    
    upcomingSessions: [
        {
            mentee: 'Sarah Khumalo',
            avatar: 'SK',
            time: 'In 3 hours',
            date: 'Today, 2:00 PM',
            topic: 'Career Planning & Next Steps',
            agenda: 'Discuss career goals, review presentation feedback, plan Q2 objectives',
            duration: '60 min',
            platform: 'Zoom',
            activeGoals: 3,
            urgent: true
        },
        {
            mentee: 'Thabo Molefe',
            avatar: 'TM',
            time: 'Tomorrow',
            date: 'Thu, 10:00 AM',
            topic: 'Time Management Deep Dive',
            agenda: 'Review weekly planning framework, discuss prioritization challenges',
            duration: '45 min',
            platform: 'Teams'
        }
    ],
    
    recentActivity: [
        {
            type: 'goal_completed',
            icon: '🏆',
            user: 'Sarah Khumalo',
            action: 'completed goal "Present to Executive Team"',
            time: '2 hours ago',
            aiSuggestion: 'AI suggests credentialing her for Public Speaking',
            actionBtn: 'Issue Credential'
        },
        {
            type: 'message',
            icon: '💬',
            user: 'Thabo Molefe',
            action: 'sent you a message',
            time: '5 hours ago',
            preview: '"Thanks for the time management tips!"',
            actionBtn: 'Reply'
        },
        {
            type: 'session_logged',
            icon: '📝',
            user: 'Grace Mokwena',
            action: 'You logged session with',
            time: 'Yesterday',
            preview: 'Leadership Development Discussion',
            actionBtn: 'View'
        }
    ],
    
    credentials: [
        {
            skill: 'Public Speaking',
            proficiency: 'advanced',
            issuer: 'James Mitchell',
            issuerRole: 'Senior Mentor',
            date: 'January 15, 2026',
            evidence: 'John delivered an outstanding presentation to the board...',
            blockchain: '0x8f4a2b9c...',
            cpd: 4
        }
    ],
    
    knowledgeNuggets: [
        {
            title: 'How to Handle Difficult Feedback Conversations',
            author: 'James Mitchell',
            authorRole: 'Senior Mentor • Discovery Bank',
            duration: '45 sec',
            views: 1234,
            likes: 287,
            rating: 4.9,
            tags: ['Leadership', 'Communication'],
            preview: 'The key to delivering constructive feedback is starting with empathy...'
        }
    ]
};

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
    console.log('Dashboard initialized with demo data');
    
    // Add smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// Navigation functions
function navigateTo(page) {
    window.location.href = page;
}

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Export demo data for other pages
if (typeof window !== 'undefined') {
    window.demoData = demoData;
}

// ============================================
// CPD TRACKER - DiscoveryMELAOS
// Professional CPD Report Generation
// ============================================

// Sample CPD Activities Data (in production, fetch from API)
const cpdActivitiesData = [
    {
        id: 'cpd-001',
        user_id: 'user-002',
        activity_type: 'credential',
        activity_title: 'Advanced Financial Modeling',
        activity_description: 'Completed comprehensive course on advanced financial modeling techniques including DCF analysis, scenario planning, and risk assessment.',
        category: 'technical',
        hours: 12.5,
        activity_date: '2026-01-15',
        evidence_url: 'https://blockchain.discoverymelaos.com/tx/0x7d3f891...',
        verification_status: 'verified',
        related_credential_id: 'cred-001'
    },
    {
        id: 'cpd-002',
        user_id: 'user-002',
        activity_type: 'training',
        activity_title: 'Leadership Excellence Workshop',
        activity_description: 'Interactive workshop on transformational leadership, team dynamics, and conflict resolution strategies.',
        category: 'leadership',
        hours: 8.0,
        activity_date: '2025-11-20',
        evidence_url: 'https://blockchain.discoverymelaos.com/tx/0x8e4g902...',
        verification_status: 'verified',
        related_session_id: 'session-002'
    },
    {
        id: 'cpd-003',
        user_id: 'user-002',
        activity_type: 'mentoring',
        activity_title: 'Strategic Mentorship Sessions',
        activity_description: 'Series of 6 mentorship sessions focusing on career development, strategic thinking, and professional growth.',
        category: 'leadership',
        hours: 10.0,
        activity_date: '2025-10-15',
        evidence_url: 'https://blockchain.discoverymelaos.com/tx/0x9f5h013...',
        verification_status: 'verified',
        related_session_id: 'session-003'
    },
    {
        id: 'cpd-004',
        user_id: 'user-002',
        activity_type: 'conference',
        activity_title: 'Professional Ethics in Finance Summit',
        activity_description: 'Annual summit covering ethical frameworks, regulatory compliance, and professional conduct standards.',
        category: 'ethics',
        hours: 4.5,
        activity_date: '2025-09-10',
        evidence_url: 'https://blockchain.discoverymelaos.com/tx/0xa6i124...',
        verification_status: 'verified'
    },
    {
        id: 'cpd-005',
        user_id: 'user-002',
        activity_type: 'reading',
        activity_title: 'Business Communication Masterclass',
        activity_description: 'Self-paced online course on effective business communication, presentation skills, and stakeholder engagement.',
        category: 'business',
        hours: 3.5,
        activity_date: '2025-08-05',
        evidence_url: 'https://blockchain.discoverymelaos.com/tx/0xb7j235...',
        verification_status: 'verified'
    }
];

// Generate and open CPD Report
function generateReport() {
    console.log('Generating CPD Report...');
    
    // Get selected report parameters
    const reportPeriod = document.getElementById('reportPeriod')?.value || '2026-ytd';
    const includeCategories = getSelectedCategories();
    const exportFormat = document.getElementById('exportFormat')?.value || 'pdf';
    
    // Filter activities based on selections
    const filteredActivities = filterActivities(cpdActivitiesData, reportPeriod, includeCategories);
    
    // Calculate totals
    const totals = calculateTotals(filteredActivities);
    
    // Store data in sessionStorage for the report page
    sessionStorage.setItem('cpdReportData', JSON.stringify({
        activities: filteredActivities,
        totals: totals,
        reportPeriod: reportPeriod,
        categories: includeCategories,
        generatedDate: new Date().toISOString(),
        exportFormat: exportFormat
    }));
    
    // Open report in new window
    window.open('cpd-report.html', '_blank');
    
    // Show success message
    showSuccess('CPD Report generated successfully!');
}

// Get selected categories from checkboxes
function getSelectedCategories() {
    const checkboxes = document.querySelectorAll('input[name="includeCategories"]:checked');
    return Array.from(checkboxes).map(cb => cb.value);
}

// Filter activities based on criteria
function filterActivities(activities, period, categories) {
    return activities.filter(activity => {
        // Filter by category
        if (categories.length > 0 && !categories.includes(activity.category)) {
            return false;
        }
        
        // Filter by period
        const activityDate = new Date(activity.activity_date);
        const now = new Date();
        
        if (period === '2026-ytd') {
            return activityDate.getFullYear() === 2026;
        } else if (period === '2025-full') {
            return activityDate.getFullYear() === 2025;
        } else if (period === 'last-12-months') {
            const twelveMonthsAgo = new Date();
            twelveMonthsAgo.setMonth(now.getMonth() - 12);
            return activityDate >= twelveMonthsAgo;
        } else if (period === 'all-time') {
            return true;
        }
        
        return true;
    });
}

// Calculate totals by category
function calculateTotals(activities) {
    const totals = {
        totalHours: 0,
        technical: 0,
        leadership: 0,
        ethics: 0,
        business: 0,
        research: 0,
        activityCount: activities.length,
        verifiedCount: 0
    };
    
    activities.forEach(activity => {
        totals.totalHours += activity.hours;
        totals[activity.category] += activity.hours;
        
        if (activity.verification_status === 'verified') {
            totals.verifiedCount++;
        }
    });
    
    // Round total hours
    totals.totalHours = Math.round(totals.totalHours * 10) / 10;
    
    return totals;
}

// Show success toast message
function showSuccess(message) {
    const toast = document.createElement('div');
    toast.className = 'toast toast-success';
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #10B981, #059669);
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 8px 24px rgba(16, 185, 129, 0.3);
        font-weight: 600;
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    console.log('CPD Tracker initialized');
    console.log(`Total CPD activities: ${cpdActivitiesData.length}`);
    
    // Load and display summary stats if elements exist
    loadCPDSummary();
});

// Load CPD summary stats
function loadCPDSummary() {
    const totals = calculateTotals(cpdActivitiesData);
    
    // Update display if elements exist
    if (document.getElementById('totalCPDHours')) {
        document.getElementById('totalCPDHours').textContent = totals.totalHours;
    }
    
    console.log('CPD Summary:', totals);
}

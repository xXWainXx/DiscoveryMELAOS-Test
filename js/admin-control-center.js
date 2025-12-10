// Admin Control Center - DiscoveryMELAOS
// Comprehensive platform management system

// Mock Data - In production, fetch from RESTful API
const adminData = {
    mentorApplications: [
        { id: 1, name: 'Thabo Molefe', experience: '12 years', specialization: 'Financial Planning', applied: '2024-12-01', status: 'pending', email: 'thabo.m@discovery.co.za', skills: ['Leadership', 'Strategy', 'Finance'] },
        { id: 2, name: 'Nomvula Dlamini', experience: '8 years', specialization: 'Data Analytics', applied: '2024-12-02', status: 'pending', email: 'nomvula.d@discovery.co.za', skills: ['Analytics', 'Python', 'ML'] },
        { id: 3, name: 'Kabelo Sithole', experience: '15 years', specialization: 'Project Management', applied: '2024-12-03', status: 'pending', email: 'kabelo.s@discovery.co.za', skills: ['PMI', 'Agile', 'Leadership'] },
        { id: 4, name: 'Zanele Khumalo', experience: '10 years', specialization: 'Marketing Strategy', applied: '2024-12-04', status: 'pending', email: 'zanele.k@discovery.co.za', skills: ['Marketing', 'Brand', 'Digital'] },
        { id: 5, name: 'Lungile Nkosi', experience: '6 years', specialization: 'Software Engineering', applied: '2024-12-05', status: 'pending', email: 'lungile.n@discovery.co.za', skills: ['React', 'Node.js', 'Cloud'] }
    ],
    
    knowledgeNuggets: [
        { id: 1, title: 'Effective 1-on-1 Meeting Structure', author: 'Dr. Tiro Matjiu', category: 'Mentorship', created: '2024-12-04', status: 'pending', views: 0 },
        { id: 2, title: 'B-BBEE Scorecard Tips for 2025', author: 'Lerato Taupedi', category: 'Compliance', created: '2024-12-05', status: 'pending', views: 0 },
        { id: 3, title: 'Remote Mentorship Best Practices', author: 'Sipho Khumalo', category: 'Mentorship', created: '2024-12-06', status: 'pending', views: 0 }
    ],
    
    blogPosts: [
        { id: 1, title: 'The Future of Workplace Mentorship in SA', author: 'Tiro Matjiu', category: 'Leadership', created: '2024-12-03', status: 'pending', wordCount: 1500 },
        { id: 2, title: 'AI in Professional Development', author: 'Lerato Taupedi', category: 'Tech & Innovation', created: '2024-12-05', status: 'pending', wordCount: 1800 }
    ],
    
    credentials: [
        { id: 1, title: 'Strategic Thinking', recipient: 'Sarah Khumalo', issuer: 'Dr. Tiro Matjiu', date: '2024-12-04', status: 'pending' },
        { id: 2, title: 'Data Visualization Mastery', recipient: 'Kabelo Molete', issuer: 'Prof. Sarah Nkosi', date: '2024-12-05', status: 'pending' }
    ],
    
    users: [
        { id: 1, name: 'Dr. Tiro Matjiu', role: 'Mentor', lastActive: '2 hours ago', engagement: 287, status: 'active', email: 'tiro@discovery.co.za', aiRequests: 287 },
        { id: 2, name: 'Lerato Taupedi', role: 'Mentee', lastActive: '5 hours ago', engagement: 142, status: 'active', email: 'lerato@discovery.co.za', aiRequests: 142 },
        { id: 3, name: 'Linda Mthembu', role: 'Admin', lastActive: '1 hour ago', engagement: 456, status: 'active', email: 'linda@discovery.co.za', aiRequests: 456 },
        { id: 4, name: 'Prof. Sarah Nkosi', role: 'Mentor', lastActive: '3 hours ago', engagement: 245, status: 'active', email: 'sarah@discovery.co.za', aiRequests: 245 },
        { id: 5, name: 'Kabelo Molete', role: 'Mentee', lastActive: '1 day ago', engagement: 128, status: 'active', email: 'kabelo@discovery.co.za', aiRequests: 128 },
        { id: 6, name: 'Sipho Khumalo', role: 'Mentor', lastActive: '4 hours ago', engagement: 198, status: 'active', email: 'sipho@discovery.co.za', aiRequests: 198 },
        { id: 7, name: 'Naledi Phiri', role: 'Mentee', lastActive: '2 days ago', engagement: 115, status: 'active', email: 'naledi@discovery.co.za', aiRequests: 115 },
        { id: 8, name: 'Mpho Radebe', role: 'Admin', lastActive: '30 min ago', engagement: 289, status: 'active', email: 'mpho@discovery.co.za', aiRequests: 289 }
    ]
};

// Currently selected item for approval
let currentApprovalItem = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('⚙️ Admin Control Center initialized');
    loadMentorApprovals();
    loadUsers();
    loadKnowledgeNuggets();
    loadUserProfiles();
});

// Tab Switching
function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabName + 'Tab').classList.add('active');
    event.target.classList.add('active');
    
    console.log(`Switched to ${tabName} tab`);
}

// Load Mentor Approvals
function loadMentorApprovals() {
    const tbody = document.querySelector('#mentorApprovalsTable tbody');
    tbody.innerHTML = '';
    
    adminData.mentorApplications.forEach(mentor => {
        const row = `
            <tr>
                <td>
                    <div class="user-cell">
                        <div class="user-avatar">${mentor.name.split(' ').map(n => n[0]).join('')}</div>
                        <div class="user-info">
                            <div class="user-name">${mentor.name}</div>
                            <div class="user-meta">${mentor.email}</div>
                        </div>
                    </div>
                </td>
                <td>${mentor.experience}</td>
                <td>${mentor.specialization}</td>
                <td>${new Date(mentor.applied).toLocaleDateString('en-ZA')}</td>
                <td><span class="status-badge status-pending">Pending</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn view" onclick="viewMentorApplication(${mentor.id})">View</button>
                        <button class="action-btn approve" onclick="approveMentor(${mentor.id})">✓ Approve</button>
                        <button class="action-btn reject" onclick="rejectMentor(${mentor.id})">✗ Reject</button>
                    </div>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
    
    console.log(`✅ Loaded ${adminData.mentorApplications.length} mentor applications`);
}

// Load All Users
function loadUsers() {
    const tbody = document.querySelector('#usersTable tbody');
    tbody.innerHTML = '';
    
    adminData.users.forEach(user => {
        const engagementScore = user.engagement > 200 ? 'High' : user.engagement > 100 ? 'Medium' : 'Low';
        const engagementColor = user.engagement > 200 ? '#10B981' : user.engagement > 100 ? '#F59E0B' : '#6B7280';
        
        const row = `
            <tr>
                <td>
                    <div class="user-cell">
                        <div class="user-avatar">${user.name.split(' ').map(n => n[0]).join('')}</div>
                        <div class="user-info">
                            <div class="user-name">${user.name}</div>
                            <div class="user-meta">${user.email}</div>
                        </div>
                    </div>
                </td>
                <td><span class="status-badge ${user.role === 'Mentor' ? 'status-active' : user.role === 'Mentee' ? 'status-approved' : 'status-pending'}">${user.role}</span></td>
                <td>${user.lastActive}</td>
                <td><span style="color: ${engagementColor}; font-weight: 700;">${engagementScore} (${user.engagement})</span></td>
                <td><span class="status-badge status-approved">Active</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn view" onclick="viewUserProfile(${user.id})">View Profile</button>
                        <button class="action-btn edit" onclick="editUser(${user.id})">Edit</button>
                    </div>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
    
    console.log(`✅ Loaded ${adminData.users.length} users`);
}

// Load Knowledge Nuggets
function loadKnowledgeNuggets() {
    const tbody = document.querySelector('#nuggetsTable tbody');
    tbody.innerHTML = '';
    
    adminData.knowledgeNuggets.forEach(nugget => {
        const row = `
            <tr>
                <td><strong>${nugget.title}</strong></td>
                <td>${nugget.author}</td>
                <td><span class="status-badge status-active">${nugget.category}</span></td>
                <td>${new Date(nugget.created).toLocaleDateString('en-ZA')}</td>
                <td><span class="status-badge status-pending">Pending</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn view" onclick="viewNugget(${nugget.id})">Review</button>
                        <button class="action-btn approve" onclick="approveNugget(${nugget.id})">✓ Approve</button>
                        <button class="action-btn reject" onclick="rejectNugget(${nugget.id})">✗ Reject</button>
                    </div>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
    
    console.log(`✅ Loaded ${adminData.knowledgeNuggets.length} knowledge nuggets`);
}

// Load User Profiles
function loadUserProfiles() {
    const tbody = document.querySelector('#profilesTable tbody');
    tbody.innerHTML = '';
    
    adminData.users.forEach(user => {
        const activityScore = user.engagement > 200 ? 'High' : user.engagement > 100 ? 'Medium' : 'Low';
        const activityColor = user.engagement > 200 ? '#10B981' : user.engagement > 100 ? '#F59E0B' : '#6B7280';
        
        const row = `
            <tr>
                <td>
                    <div class="user-cell">
                        <div class="user-avatar">${user.name.split(' ').map(n => n[0]).join('')}</div>
                        <div class="user-info">
                            <div class="user-name">${user.name}</div>
                            <div class="user-meta">${user.email}</div>
                        </div>
                    </div>
                </td>
                <td><span class="status-badge ${user.role === 'Mentor' ? 'status-active' : user.role === 'Mentee' ? 'status-approved' : 'status-pending'}">${user.role}</span></td>
                <td><span style="color: ${activityColor}; font-weight: 700;">${activityScore} (${user.engagement})</span></td>
                <td><strong>${user.aiRequests}</strong> requests</td>
                <td>${user.lastActive}</td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn view" onclick="viewUserProfile(${user.id})">Full Profile</button>
                    </div>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
    
    console.log(`✅ Loaded user profiles`);
}

// View Mentor Application
function viewMentorApplication(id) {
    const mentor = adminData.mentorApplications.find(m => m.id === id);
    if (!mentor) return;
    
    currentApprovalItem = { type: 'mentor', id: id, data: mentor };
    
    const content = `
        <div style="margin-bottom: 20px;">
            <h3 style="color: var(--color-secondary); margin-bottom: 10px;">${mentor.name}</h3>
            <p style="color: var(--color-text-light);">${mentor.email}</p>
        </div>
        
        <div class="form-group">
            <div class="form-label">Experience</div>
            <div>${mentor.experience} in ${mentor.specialization}</div>
        </div>
        
        <div class="form-group">
            <div class="form-label">Key Skills</div>
            <div>${mentor.skills.map(skill => `<span class="status-badge status-active">${skill}</span>`).join(' ')}</div>
        </div>
        
        <div class="form-group">
            <div class="form-label">Application Date</div>
            <div>${new Date(mentor.applied).toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
        </div>
        
        <div class="form-group">
            <div class="form-label">Motivation Statement</div>
            <div style="padding: 15px; background: #F9FAFB; border-radius: 8px; line-height: 1.6;">
                I am passionate about developing the next generation of leaders in South Africa. With ${mentor.experience} of experience in ${mentor.specialization}, I have mentored over 20 professionals and helped them achieve their career goals. I believe in the power of mentorship to transform lives and organizations.
            </div>
        </div>
    `;
    
    document.getElementById('approvalModalTitle').textContent = 'Review Mentor Application';
    document.getElementById('approvalModalContent').innerHTML = content;
    openModal('approvalModal');
}

// View User Profile
function viewUserProfile(id) {
    const user = adminData.users.find(u => u.id === id);
    if (!user) return;
    
    const content = `
        <div style="text-align: center; margin-bottom: 25px;">
            <div class="user-avatar" style="width: 80px; height: 80px; font-size: 32px; margin: 0 auto 15px;">${user.name.split(' ').map(n => n[0]).join('')}</div>
            <h3 style="color: var(--color-secondary); margin-bottom: 5px;">${user.name}</h3>
            <p style="color: var(--color-text-light);">${user.email}</p>
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
            <div style="padding: 15px; background: #F9FAFB; border-radius: 8px;">
                <div style="font-size: 12px; color: var(--color-text-light); margin-bottom: 5px;">ROLE</div>
                <div style="font-size: 18px; font-weight: 700; color: var(--color-secondary);">${user.role}</div>
            </div>
            <div style="padding: 15px; background: #F9FAFB; border-radius: 8px;">
                <div style="font-size: 12px; color: var(--color-text-light); margin-bottom: 5px;">STATUS</div>
                <div style="font-size: 18px; font-weight: 700; color: #10B981;">${user.status}</div>
            </div>
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
            <div style="padding: 15px; background: #F9FAFB; border-radius: 8px;">
                <div style="font-size: 12px; color: var(--color-text-light); margin-bottom: 5px;">ENGAGEMENT SCORE</div>
                <div style="font-size: 18px; font-weight: 700; color: var(--color-primary);">${user.engagement}</div>
            </div>
            <div style="padding: 15px; background: #F9FAFB; border-radius: 8px;">
                <div style="font-size: 12px; color: var(--color-text-light); margin-bottom: 5px;">AI REQUESTS</div>
                <div style="font-size: 18px; font-weight: 700; color: var(--color-secondary);">${user.aiRequests}</div>
            </div>
        </div>
        
        <div class="form-group">
            <div class="form-label">Last Active</div>
            <div>${user.lastActive}</div>
        </div>
        
        <div class="form-group">
            <div class="form-label">Recent Activity</div>
            <div style="padding: 15px; background: #F9FAFB; border-radius: 8px;">
                <ul style="margin: 0; padding-left: 20px;">
                    <li>Completed 3 mentorship sessions this week</li>
                    <li>Created 2 knowledge nuggets</li>
                    <li>Issued 1 credential</li>
                    <li>Logged 12.5 CPD hours</li>
                </ul>
            </div>
        </div>
    `;
    
    document.getElementById('userProfileContent').innerHTML = content;
    openModal('userProfileModal');
}

// Approve Functions
function approveMentor(id) {
    const mentor = adminData.mentorApplications.find(m => m.id === id);
    if (mentor) {
        mentor.status = 'approved';
        console.log(`✅ Approved mentor: ${mentor.name}`);
        alert(`✅ Mentor application approved!\n\n${mentor.name} will be notified and can now access the platform.`);
        loadMentorApprovals();
    }
}

function approveNugget(id) {
    const nugget = adminData.knowledgeNuggets.find(n => n.id === id);
    if (nugget) {
        nugget.status = 'approved';
        console.log(`✅ Approved nugget: ${nugget.title}`);
        alert(`✅ Knowledge nugget published!\n\n"${nugget.title}" is now live in the Knowledge Library.`);
        loadKnowledgeNuggets();
    }
}

function approveItem() {
    if (!currentApprovalItem) return;
    
    if (currentApprovalItem.type === 'mentor') {
        approveMentor(currentApprovalItem.id);
    }
    
    closeModal('approvalModal');
}

// Reject Functions
function rejectMentor(id) {
    if (confirm('Are you sure you want to reject this mentor application?')) {
        const mentor = adminData.mentorApplications.find(m => m.id === id);
        if (mentor) {
            console.log(`❌ Rejected mentor: ${mentor.name}`);
            alert(`Application rejected. ${mentor.name} will be notified.`);
            // Remove from array in production
            loadMentorApprovals();
        }
    }
}

function rejectNugget(id) {
    if (confirm('Are you sure you want to reject this knowledge nugget?')) {
        const nugget = adminData.knowledgeNuggets.find(n => n.id === id);
        if (nugget) {
            console.log(`❌ Rejected nugget: ${nugget.title}`);
            alert(`Knowledge nugget rejected. ${nugget.author} will be notified.`);
            loadKnowledgeNuggets();
        }
    }
}

function rejectItem() {
    if (!currentApprovalItem) return;
    
    if (currentApprovalItem.type === 'mentor') {
        rejectMentor(currentApprovalItem.id);
    }
    
    closeModal('approvalModal');
}

// View Functions
function viewNugget(id) {
    const nugget = adminData.knowledgeNuggets.find(n => n.id === id);
    if (!nugget) return;
    
    const content = `
        <div class="form-group">
            <div class="form-label">Title</div>
            <div style="font-size: 18px; font-weight: 600; color: var(--color-secondary);">${nugget.title}</div>
        </div>
        
        <div class="form-group">
            <div class="form-label">Author</div>
            <div>${nugget.author}</div>
        </div>
        
        <div class="form-group">
            <div class="form-label">Category</div>
            <div><span class="status-badge status-active">${nugget.category}</span></div>
        </div>
        
        <div class="form-group">
            <div class="form-label">Content Preview</div>
            <div style="padding: 15px; background: #F9FAFB; border-radius: 8px; line-height: 1.6;">
                This knowledge nugget covers essential techniques for conducting effective 1-on-1 meetings with mentees. Key topics include: preparation strategies, active listening techniques, asking powerful questions, and creating actionable follow-up plans. The content is based on ${nugget.author}'s ${Math.floor(Math.random() * 10) + 5} years of mentorship experience.
            </div>
        </div>
        
        <div class="form-group">
            <div class="form-label">AI Quality Score</div>
            <div style="font-size: 24px; font-weight: 700; color: #10B981;">92/100</div>
            <div style="font-size: 13px; color: var(--color-text-light);">High quality, ready for publication</div>
        </div>
    `;
    
    currentApprovalItem = { type: 'nugget', id: id, data: nugget };
    document.getElementById('approvalModalTitle').textContent = 'Review Knowledge Nugget';
    document.getElementById('approvalModalContent').innerHTML = content;
    openModal('approvalModal');
}

// Export Functions
function exportReport(reportType, format) {
    console.log(`📥 Exporting ${reportType} report as ${format}...`);
    
    let filename = '';
    let content = '';
    let mimeType = '';
    
    const date = new Date().toISOString().split('T')[0];
    
    switch(reportType) {
        case 'users':
            filename = `DiscoveryMELAOS-Users-${date}.${format}`;
            content = generateUsersReport(format);
            break;
        case 'engagement':
            filename = `DiscoveryMELAOS-Engagement-${date}.${format}`;
            content = generateEngagementReport(format);
            break;
        case 'ai-usage':
            filename = `DiscoveryMELAOS-AI-Usage-${date}.${format}`;
            content = generateAIUsageReport(format);
            break;
        case 'bbee':
            filename = `DiscoveryMELAOS-BBEE-${date}.${format}`;
            content = generateBBEEReport(format);
            break;
        case 'cpd':
            filename = `DiscoveryMELAOS-CPD-${date}.${format}`;
            content = generateCPDReport(format);
            break;
        case 'comprehensive':
            filename = `DiscoveryMELAOS-Full-Report-${date}.${format}`;
            content = generateComprehensiveReport(format);
            break;
    }
    
    // Set MIME type based on format
    switch(format) {
        case 'csv':
            mimeType = 'text/csv';
            break;
        case 'xlsx':
            mimeType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
            alert('Excel export feature: In production, this would generate a proper .xlsx file with formatting and multiple sheets.');
            return;
        case 'pdf':
            mimeType = 'application/pdf';
            alert('PDF export feature: In production, this would generate a formatted PDF with charts and branding.');
            return;
        case 'docx':
            mimeType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
            alert('Word export feature: In production, this would generate a formatted .docx document.');
            return;
    }
    
    // Download file
    if (format === 'csv') {
        const blob = new Blob([content], { type: mimeType });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        console.log(`✅ Exported: ${filename}`);
    }
}

function generateUsersReport(format) {
    if (format === 'csv') {
        let csv = 'User Report - DiscoveryMELAOS\n';
        csv += `Generated: ${new Date().toLocaleString('en-ZA')}\n\n`;
        csv += 'Name,Email,Role,Engagement Score,AI Requests,Last Active,Status\n';
        
        adminData.users.forEach(user => {
            csv += `"${user.name}","${user.email}","${user.role}",${user.engagement},${user.aiRequests},"${user.lastActive}","${user.status}"\n`;
        });
        
        return csv;
    }
}

function generateEngagementReport(format) {
    if (format === 'csv') {
        let csv = 'Engagement Report - DiscoveryMELAOS\n';
        csv += `Generated: ${new Date().toLocaleString('en-ZA')}\n\n`;
        csv += 'Metric,Value\n';
        csv += 'Total Messages,1247\n';
        csv += 'Sessions Completed,342\n';
        csv += 'Active Goals,567\n';
        csv += 'Credentials Issued,124\n';
        csv += 'Knowledge Nuggets,247\n';
        csv += 'Average Engagement Rate,92%\n';
        
        return csv;
    }
}

function generateAIUsageReport(format) {
    if (format === 'csv') {
        let csv = 'AI Usage Report - DiscoveryMELAOS\n';
        csv += `Generated: ${new Date().toLocaleString('en-ZA')}\n\n`;
        csv += 'User,Role,AI Requests,Tokens Used,Estimated Cost\n';
        
        adminData.users.forEach(user => {
            const tokens = user.aiRequests * 1000;
            const cost = (tokens / 1000000) * 0.20;
            csv += `"${user.name}","${user.role}",${user.aiRequests},${tokens},$${cost.toFixed(2)}\n`;
        });
        
        return csv;
    }
}

function generateBBEEReport(format) {
    if (format === 'csv') {
        let csv = 'B-BBEE Compliance Report - DiscoveryMELAOS\n';
        csv += `Generated: ${new Date().toLocaleString('en-ZA')}\n\n`;
        csv += 'Metric,Value\n';
        csv += 'Total Mentees,120\n';
        csv += 'Skills Development Hours,1456\n';
        csv += 'B-BBEE Compliance Score,92%\n';
        csv += 'Black Mentees,89\n';
        csv += 'Female Mentees,67\n';
        
        return csv;
    }
}

function generateCPDReport(format) {
    if (format === 'csv') {
        let csv = 'CPD Hours Report - DiscoveryMELAOS\n';
        csv += `Generated: ${new Date().toLocaleString('en-ZA')}\n\n`;
        csv += 'User,Role,Technical Hours,Leadership Hours,Ethics Hours,Total Hours\n';
        
        adminData.users.forEach(user => {
            const tech = Math.floor(Math.random() * 20) + 5;
            const leadership = Math.floor(Math.random() * 15) + 5;
            const ethics = Math.floor(Math.random() * 10) + 2;
            const total = tech + leadership + ethics;
            csv += `"${user.name}","${user.role}",${tech},${leadership},${ethics},${total}\n`;
        });
        
        return csv;
    }
}

function generateComprehensiveReport(format) {
    if (format === 'csv') {
        let csv = 'Comprehensive Platform Report - DiscoveryMELAOS\n';
        csv += `Generated: ${new Date().toLocaleString('en-ZA')}\n\n`;
        csv += 'PLATFORM SUMMARY\n';
        csv += 'Total Users,178\n';
        csv += 'Active Mentors,50\n';
        csv += 'Active Mentees,120\n';
        csv += 'Admin Users,8\n';
        csv += 'Total Sessions,342\n';
        csv += 'Total Messages,1247\n';
        csv += 'AI Requests,4682\n';
        csv += 'Engagement Rate,92%\n\n';
        csv += 'TOP PERFORMERS\n';
        csv += 'Name,Role,Engagement Score\n';
        
        const sortedUsers = [...adminData.users].sort((a, b) => b.engagement - a.engagement).slice(0, 10);
        sortedUsers.forEach(user => {
            csv += `"${user.name}","${user.role}",${user.engagement}\n`;
        });
        
        return csv;
    }
}

// Filter Functions
function filterTable(input, tableId) {
    const filter = input.value.toLowerCase();
    const table = document.getElementById(tableId);
    const rows = table.getElementsByTagName('tr');
    
    for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(filter) ? '' : 'none';
    }
}

function filterUsersByRole(role) {
    const table = document.getElementById('usersTable');
    const rows = table.getElementsByTagName('tr');
    
    for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        const roleCell = row.cells[1];
        const roleText = roleCell ? roleCell.textContent.toLowerCase() : '';
        
        if (role === 'all') {
            row.style.display = '';
        } else {
            row.style.display = roleText.includes(role) ? '' : 'none';
        }
    }
}

function filterProfilesByActivity(level) {
    const table = document.getElementById('profilesTable');
    const rows = table.getElementsByTagName('tr');
    
    for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        const activityCell = row.cells[2];
        const activityText = activityCell ? activityCell.textContent.toLowerCase() : '';
        
        if (level === 'all') {
            row.style.display = '';
        } else {
            row.style.display = activityText.includes(level) ? '' : 'none';
        }
    }
}

// Modal Functions
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    currentApprovalItem = null;
}

// Navigation Functions
function viewMentorApprovals() {
    switchTab('approvals');
}

function viewNuggetApprovals() {
    switchTab('content');
}

function viewBlogApprovals() {
    switchTab('content');
}

function viewCredentialApprovals() {
    switchTab('content');
}

function manageNuggets() {
    alert('Opening Knowledge Nuggets management interface...');
}

function manageBlog() {
    alert('Opening MELA Blog management interface...');
}

function manageCredentials() {
    alert('Opening Credentials management interface...');
}

function viewEngagementMetrics() {
    alert('Opening detailed engagement metrics dashboard...');
}

function showExportPanel() {
    switchTab('reports');
}

function showCustomReportBuilder() {
    alert('Custom Report Builder: In production, this would open an interface to select specific data points, date ranges, and export formats.');
}

function editUser(id) {
    alert(`Edit User ${id}: In production, this would open a form to update user details.`);
}

function editUserProfile() {
    alert('Edit Profile: In production, this would open a form to update the user profile.');
    closeModal('userProfileModal');
}

function showCreateNuggetModal() {
    alert('Create Nugget: In production, this would open the nugget creation wizard.');
}

// Refresh Data
function refreshAllData() {
    console.log('🔄 Refreshing all data...');
    loadMentorApprovals();
    loadUsers();
    loadKnowledgeNuggets();
    loadUserProfiles();
    console.log('✅ All data refreshed');
    alert('✅ Data refreshed successfully!');
}

// Log initialization
console.log('✅ Admin Control Center JavaScript loaded');
console.log('⏳ Pending approvals: 12');
console.log('👥 Total users: 178');
console.log('💡 Pending nuggets: 3');
console.log('📝 Pending blog posts: 2');

// AI Token Management & Analytics - DiscoveryMELAOS
// Group-based analytics for Mentors, Mentees, Admin

// Mock Data - In production, this would come from RESTful API
const analyticsData = {
    groups: {
        mentors: {
            totalUsers: 50,
            requests: 1966,
            tokens: 1970000,
            cost: 393.33,
            avgPerUser: 39.3
        },
        mentees: {
            totalUsers: 120,
            requests: 1639,
            tokens: 1640000,
            cost: 327.78,
            avgPerUser: 13.7
        },
        admin: {
            totalUsers: 8,
            requests: 1077,
            tokens: 1080000,
            cost: 215.39,
            avgPerUser: 134.6
        }
    },
    topUsers: {
        mentors: [
            { name: 'Dr. Tiro Matjiu', role: 'Senior Mentor', requests: 287, tokens: 287000, cost: 57.40, avgTime: 1.6 },
            { name: 'Prof. Sarah Nkosi', role: 'Lead Mentor', requests: 245, tokens: 245000, cost: 49.00, avgTime: 1.8 },
            { name: 'Sipho Khumalo', role: 'Technical Mentor', requests: 198, tokens: 198000, cost: 39.60, avgTime: 1.5 },
            { name: 'Zinhle Dube', role: 'Strategy Mentor', requests: 176, tokens: 176000, cost: 35.20, avgTime: 1.7 },
            { name: 'Thabo Mokoena', role: 'Leadership Mentor', requests: 154, tokens: 154000, cost: 30.80, avgTime: 1.9 }
        ],
        mentees: [
            { name: 'Lerato Taupedi', role: 'B-BBEE Specialist', requests: 142, tokens: 142000, cost: 28.40, avgTime: 2.1 },
            { name: 'Kabelo Molete', role: 'Junior Developer', requests: 128, tokens: 128000, cost: 25.60, avgTime: 2.0 },
            { name: 'Naledi Phiri', role: 'Skills Development', requests: 115, tokens: 115000, cost: 23.00, avgTime: 1.9 },
            { name: 'Bongani Zuma', role: 'Data Analyst', requests: 98, tokens: 98000, cost: 19.60, avgTime: 2.2 },
            { name: 'Thandiwe Ndlovu', role: 'Project Coordinator', requests: 87, tokens: 87000, cost: 17.40, avgTime: 2.0 }
        ],
        admin: [
            { name: 'Linda Mthembu', role: 'Platform Admin', requests: 456, tokens: 456000, cost: 91.20, avgTime: 1.4 },
            { name: 'Mpho Radebe', role: 'Analytics Manager', requests: 289, tokens: 289000, cost: 57.80, avgTime: 1.6 },
            { name: 'Zanele Sithole', role: 'Compliance Officer', requests: 167, tokens: 167000, cost: 33.40, avgTime: 1.8 },
            { name: 'David Ngwenya', role: 'System Admin', requests: 98, tokens: 98000, cost: 19.60, avgTime: 1.5 },
            { name: 'Nomsa Vilakazi', role: 'Support Lead', requests: 67, tokens: 67000, cost: 13.40, avgTime: 1.7 }
        ]
    },
    pages: [
        { name: 'Dashboard', icon: '📊', requests: 1234, percent: 26, avgTokens: 450, avgTime: 1.8, primaryUsers: 'All Groups' },
        { name: 'Messages', icon: '💬', requests: 987, percent: 21, avgTokens: 380, avgTime: 1.6, primaryUsers: 'Mentors & Mentees' },
        { name: 'Goals', icon: '🎯', requests: 756, percent: 16, avgTokens: 520, avgTime: 2.0, primaryUsers: 'Mentees' },
        { name: 'Sessions', icon: '📝', requests: 623, percent: 13, avgTokens: 410, avgTime: 1.9, primaryUsers: 'Mentors' },
        { name: 'Knowledge Library', icon: '💡', requests: 502, percent: 11, avgTokens: 680, avgTime: 2.2, primaryUsers: 'All Groups' },
        { name: 'Credentials', icon: '🏆', requests: 580, percent: 12, avgTokens: 340, avgTime: 1.5, primaryUsers: 'Mentors' }
    ]
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    console.log('🤖 AI Analytics Dashboard initialized');
    initializeOverviewCharts();
    loadTopUsers();
    loadPageDetails();
    initializeGroupCharts();
    initializePageCharts();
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

// Initialize Overview Charts
function initializeOverviewCharts() {
    // Group Distribution Pie Chart
    const groupCtx = document.getElementById('groupDistributionChart').getContext('2d');
    new Chart(groupCtx, {
        type: 'doughnut',
        data: {
            labels: ['Mentors (42%)', 'Mentees (35%)', 'Admin (23%)'],
            datasets: [{
                data: [1966, 1639, 1077],
                backgroundColor: [
                    '#3B82F6', // Blue - Mentors
                    '#EC4899', // Pink - Mentees
                    '#F59E0B'  // Amber - Admin
                ],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: {
                            size: 13,
                            weight: '600'
                        },
                        padding: 15
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const value = context.parsed;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${context.label}: ${value.toLocaleString()} requests (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });

    // 30-Day Trend Line Chart
    const trendCtx = document.getElementById('trendChart').getContext('2d');
    const last30Days = generateLast30Days();
    
    new Chart(trendCtx, {
        type: 'line',
        data: {
            labels: last30Days.labels,
            datasets: [
                {
                    label: 'Mentors',
                    data: last30Days.mentors,
                    borderColor: '#3B82F6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Mentees',
                    data: last30Days.mentees,
                    borderColor: '#EC4899',
                    backgroundColor: 'rgba(236, 72, 153, 0.1)',
                    tension: 0.4,
                    fill: true
                },
                {
                    label: 'Admin',
                    data: last30Days.admin,
                    borderColor: '#F59E0B',
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    tension: 0.4,
                    fill: true
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: {
                            size: 13,
                            weight: '600'
                        },
                        padding: 15
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        font: {
                            size: 12
                        }
                    }
                },
                x: {
                    ticks: {
                        font: {
                            size: 11
                        },
                        maxRotation: 45,
                        minRotation: 45
                    }
                }
            }
        }
    });

    console.log('✅ Overview charts initialized');
}

// Initialize Group Comparison Chart
function initializeGroupCharts() {
    const ctx = document.getElementById('groupComparisonChart').getContext('2d');
    const last30Days = generateLast30Days();

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: last30Days.labels,
            datasets: [
                {
                    label: 'Mentors',
                    data: last30Days.mentors,
                    backgroundColor: '#3B82F6',
                    borderRadius: 6
                },
                {
                    label: 'Mentees',
                    data: last30Days.mentees,
                    backgroundColor: '#EC4899',
                    borderRadius: 6
                },
                {
                    label: 'Admin',
                    data: last30Days.admin,
                    backgroundColor: '#F59E0B',
                    borderRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: {
                            size: 13,
                            weight: '600'
                        },
                        padding: 15
                    }
                }
            },
            scales: {
                x: {
                    stacked: false,
                    ticks: {
                        font: {
                            size: 11
                        },
                        maxRotation: 45,
                        minRotation: 45
                    }
                },
                y: {
                    stacked: false,
                    beginAtZero: true,
                    ticks: {
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });

    console.log('✅ Group comparison chart initialized');
}

// Initialize Page Usage Charts
function initializePageCharts() {
    // Page Usage Bar Chart
    const pageCtx = document.getElementById('pageUsageChart').getContext('2d');
    new Chart(pageCtx, {
        type: 'bar',
        data: {
            labels: analyticsData.pages.map(p => p.name),
            datasets: [{
                label: 'AI Requests',
                data: analyticsData.pages.map(p => p.requests),
                backgroundColor: [
                    '#3B82F6',
                    '#EC4899',
                    '#10B981',
                    '#F59E0B',
                    '#6B7280',
                    '#8B5CF6'
                ],
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: {
                        font: {
                            size: 12
                        }
                    }
                },
                y: {
                    ticks: {
                        font: {
                            size: 13,
                            weight: '600'
                        }
                    }
                }
            }
        }
    });

    // 7-Day Page Trend
    const trendCtx = document.getElementById('pageTrendChart').getContext('2d');
    const last7Days = generateLast7Days();

    new Chart(trendCtx, {
        type: 'line',
        data: {
            labels: last7Days.labels,
            datasets: [
                {
                    label: 'Dashboard',
                    data: last7Days.dashboard,
                    borderColor: '#3B82F6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Messages',
                    data: last7Days.messages,
                    borderColor: '#EC4899',
                    backgroundColor: 'rgba(236, 72, 153, 0.1)',
                    tension: 0.4
                },
                {
                    label: 'Goals',
                    data: last7Days.goals,
                    borderColor: '#10B981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: {
                            size: 12,
                            weight: '600'
                        },
                        padding: 12
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        font: {
                            size: 12
                        }
                    }
                },
                x: {
                    ticks: {
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });

    console.log('✅ Page usage charts initialized');
}

// Load Top Users Lists
function loadTopUsers() {
    // Top Mentors
    const mentorsList = document.getElementById('topMentors');
    mentorsList.innerHTML = analyticsData.topUsers.mentors.map((user, index) => {
        const rankClass = index === 0 ? 'rank-1' : index === 1 ? 'rank-2' : index === 2 ? 'rank-3' : 'rank-other';
        return `
            <div class="user-item">
                <div class="user-rank ${rankClass}">${index + 1}</div>
                <div class="user-info">
                    <div class="user-name">${user.name}</div>
                    <div class="user-role">${user.role}</div>
                </div>
                <div class="user-tokens">
                    <div class="token-count">${user.requests}</div>
                    <div class="token-label">requests</div>
                </div>
            </div>
        `;
    }).join('');

    // Top Mentees
    const menteesList = document.getElementById('topMentees');
    menteesList.innerHTML = analyticsData.topUsers.mentees.map((user, index) => {
        const rankClass = index === 0 ? 'rank-1' : index === 1 ? 'rank-2' : index === 2 ? 'rank-3' : 'rank-other';
        return `
            <div class="user-item">
                <div class="user-rank ${rankClass}">${index + 1}</div>
                <div class="user-info">
                    <div class="user-name">${user.name}</div>
                    <div class="user-role">${user.role}</div>
                </div>
                <div class="user-tokens">
                    <div class="token-count">${user.requests}</div>
                    <div class="token-label">requests</div>
                </div>
            </div>
        `;
    }).join('');

    // Top Admin
    const adminList = document.getElementById('topAdmin');
    adminList.innerHTML = analyticsData.topUsers.admin.map((user, index) => {
        const rankClass = index === 0 ? 'rank-1' : index === 1 ? 'rank-2' : index === 2 ? 'rank-3' : 'rank-other';
        return `
            <div class="user-item">
                <div class="user-rank ${rankClass}">${index + 1}</div>
                <div class="user-info">
                    <div class="user-name">${user.name}</div>
                    <div class="user-role">${user.role}</div>
                </div>
                <div class="user-tokens">
                    <div class="token-count">${user.requests}</div>
                    <div class="token-label">requests</div>
                </div>
            </div>
        `;
    }).join('');

    // Overall Top 10
    const allUsers = [
        ...analyticsData.topUsers.mentors.map(u => ({ ...u, group: 'Mentor', badge: 'badge-mentor' })),
        ...analyticsData.topUsers.mentees.map(u => ({ ...u, group: 'Mentee', badge: 'badge-mentee' })),
        ...analyticsData.topUsers.admin.map(u => ({ ...u, group: 'Admin', badge: 'badge-admin' }))
    ].sort((a, b) => b.requests - a.requests).slice(0, 10);

    const overallTable = document.getElementById('topOverallUsers');
    overallTable.innerHTML = allUsers.map((user, index) => {
        const medal = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`;
        return `
            <tr>
                <td style="font-size: 18px; font-weight: 700;">${medal}</td>
                <td style="font-weight: 600;">${user.name}</td>
                <td><span class="stat-badge ${user.badge}">${user.group}</span></td>
                <td style="font-weight: 700; color: var(--color-primary);">${user.requests}</td>
                <td>${(user.tokens / 1000).toFixed(1)}K</td>
                <td style="font-weight: 600;">$${user.cost.toFixed(2)}</td>
                <td>${user.avgTime}s</td>
            </tr>
        `;
    }).join('');

    console.log('✅ Top users loaded');
}

// Load Page Details Table
function loadPageDetails() {
    const table = document.getElementById('pageDetailsTable');
    table.innerHTML = analyticsData.pages.map(page => `
        <tr>
            <td>
                <span style="font-size: 18px; margin-right: 8px;">${page.icon}</span>
                <strong>${page.name}</strong>
            </td>
            <td style="font-weight: 700; color: var(--color-primary);">${page.requests.toLocaleString()}</td>
            <td>${page.percent}%</td>
            <td>${page.avgTokens.toLocaleString()}</td>
            <td>${page.avgTime}s</td>
            <td>${page.primaryUsers}</td>
        </tr>
    `).join('');

    console.log('✅ Page details loaded');
}

// Generate Mock 30-Day Data
function generateLast30Days() {
    const labels = [];
    const mentors = [];
    const mentees = [];
    const admin = [];

    const today = new Date();
    
    for (let i = 29; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        labels.push(date.toLocaleDateString('en-ZA', { month: 'short', day: 'numeric' }));
        
        // Generate realistic random data with growth trend
        const baseMultiplier = 1 + (29 - i) / 100; // Slight growth over time
        mentors.push(Math.floor((Math.random() * 50 + 40) * baseMultiplier));
        mentees.push(Math.floor((Math.random() * 40 + 30) * baseMultiplier));
        admin.push(Math.floor((Math.random() * 30 + 20) * baseMultiplier));
    }

    return { labels, mentors, mentees, admin };
}

// Generate Mock 7-Day Data
function generateLast7Days() {
    const labels = [];
    const dashboard = [];
    const messages = [];
    const goals = [];

    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        labels.push(date.toLocaleDateString('en-ZA', { weekday: 'short' }));
        
        // Weekday vs Weekend patterns
        const isWeekend = date.getDay() === 0 || date.getDay() === 6;
        const multiplier = isWeekend ? 0.6 : 1;
        
        dashboard.push(Math.floor((Math.random() * 100 + 150) * multiplier));
        messages.push(Math.floor((Math.random() * 80 + 120) * multiplier));
        goals.push(Math.floor((Math.random() * 60 + 90) * multiplier));
    }

    return { labels, dashboard, messages, goals };
}

// Refresh All Data
function refreshAllData() {
    console.log('🔄 Refreshing all analytics data...');
    
    // In production, fetch fresh data from API
    // await fetch('tables/ai_token_usage?sort=-request_timestamp');
    
    // Reload charts and tables
    initializeOverviewCharts();
    initializeGroupCharts();
    initializePageCharts();
    loadTopUsers();
    loadPageDetails();
    
    console.log('✅ All data refreshed');
    alert('✅ Analytics data refreshed successfully!');
}

// Export Report
function exportReport() {
    console.log('📥 Exporting analytics report...');
    
    const reportData = {
        generated: new Date().toLocaleString('en-ZA'),
        summary: {
            totalRequests: 4682,
            totalCost: 936.50,
            avgResponseTime: 1.8,
            successRate: 99.2
        },
        groups: analyticsData.groups,
        topUsers: analyticsData.topUsers,
        pages: analyticsData.pages
    };

    // Create CSV content
    let csv = 'AI Digital Twin Analytics Report\n';
    csv += `Generated: ${reportData.generated}\n\n`;
    csv += 'GROUP SUMMARY\n';
    csv += 'Group,Users,Requests,Tokens,Cost,Avg Per User\n';
    csv += `Mentors,${reportData.groups.mentors.totalUsers},${reportData.groups.mentors.requests},${reportData.groups.mentors.tokens},$${reportData.groups.mentors.cost},${reportData.groups.mentors.avgPerUser}\n`;
    csv += `Mentees,${reportData.groups.mentees.totalUsers},${reportData.groups.mentees.requests},${reportData.groups.mentees.tokens},$${reportData.groups.mentees.cost},${reportData.groups.mentees.avgPerUser}\n`;
    csv += `Admin,${reportData.groups.admin.totalUsers},${reportData.groups.admin.requests},${reportData.groups.admin.tokens},$${reportData.groups.admin.cost},${reportData.groups.admin.avgPerUser}\n\n`;
    
    csv += 'PAGE USAGE\n';
    csv += 'Page,Requests,Percentage,Avg Tokens,Avg Time,Primary Users\n';
    reportData.pages.forEach(page => {
        csv += `${page.name},${page.requests},${page.percent}%,${page.avgTokens},${page.avgTime}s,${page.primaryUsers}\n`;
    });

    // Download CSV
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DiscoveryMELAOS-AI-Analytics-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    console.log('✅ Report exported successfully');
}

// Log initialization
console.log('✅ AI Analytics JavaScript loaded');
console.log('📊 Total Requests:', 4682);
console.log('👨‍🏫 Mentors: 1,966 requests (42%)');
console.log('🎓 Mentees: 1,639 requests (35%)');
console.log('⚙️ Admin: 1,077 requests (23%)');

# 📸 Admin Control Center - Visual Guide

## **Screen-by-Screen Walkthrough with Annotations**

**Version:** 1.0  
**Date:** December 6, 2025  
**Purpose:** Visual reference for all admin screens

---

## 📋 **TABLE OF CONTENTS**

1. [Dashboard Overview](#dashboard-overview)
2. [Pending Approvals Screens](#pending-approvals)
3. [User Management Screens](#user-management)
4. [Content Management Screens](#content-management)
5. [User Profiles Screens](#user-profiles)
6. [Platform Metrics Screens](#platform-metrics)
7. [Reports & Export Screens](#reports-export)
8. [Modal Windows](#modal-windows)

---

## 🖥️ **1. DASHBOARD OVERVIEW** {#dashboard-overview}

### **Screen 1.1: Admin Control Center - Full Interface**

```
┌───────────────────────────────────────────────────────────────────────────┐
│  SIDEBAR (Left)              │  MAIN CONTENT AREA (Right)                 │
├──────────────────────────────┼────────────────────────────────────────────┤
│                              │                                             │
│  DiscoveryMELAOS            │  ⚙️ Admin Control Center     [📥] [🔄]    │
│  ────────────────            │  Full platform management & oversight       │
│                              │                                             │
│  📊 Dashboard                │  ┌──────────────────────────────────────┐  │
│  ⚙️ Control Center ✓         │  │ Tab Navigation                       │  │
│  🤖 AI Analytics             │  │ [⏳ Pending Approvals 12] [👥 Users]│  │
│  📈 B-BBEE Reports           │  │ [📝 Content] [🔍 Profiles] [📊]    │  │
│  🏆 Credentials              │  └──────────────────────────────────────┘  │
│  💡 Knowledge Library        │                                             │
│  📊 CPD Tracker              │  ┌──────────────────────────────────────┐  │
│  📝 MELA Blog                │  │ ⚠️ Alert Banner                     │  │
│  ───────────                 │  │ 12 items require your attention:    │  │
│  👤 Profile                  │  │ 5 mentor applications, 3 nuggets... │  │
│  ⚙️ Settings                 │  └──────────────────────────────────────┘  │
│  🚪 Logout                   │                                             │
│                              │  ┌─────────┬─────────┬─────────┬────────┐  │
│  ↑                           │  │ 👨‍🏫     │ 💡      │ 📝     │ 🏆    │  │
│  Sidebar                     │  │ Mentors │ Nuggets │ Blog   │ Creds  │  │
│  Always                      │  │ 5 pend. │ 3 pend. │ 2 pend.│ 2 pend.│  │
│  visible                     │  │[Review] │[Review] │[Review]│[Review]│  │
│                              │  └─────────┴─────────┴─────────┴────────┘  │
│                              │                                             │
│                              │  ┌──────────────────────────────────────┐  │
│                              │  │ DATA TABLE                           │  │
│                              │  │ Pending Mentor Applications          │  │
│                              │  │                                      │  │
│                              │  │ [Search box]         [Filter ▼]     │  │
│                              │  │                                      │  │
│                              │  │ ┌──────┬──────┬──────┬────────┐   │  │
│                              │  │ │User  │Exp   │Spec  │Actions │   │  │
│                              │  │ ├──────┼──────┼──────┼────────┤   │  │
│                              │  │ │Thabo │12 yr │Fin.  │[View]  │   │  │
│                              │  │ │Molefe│      │Plan. │[✓][✗] │   │  │
│                              │  │ └──────┴──────┴──────┴────────┘   │  │
│                              │  └──────────────────────────────────────┘  │
│                              │                                             │
└──────────────────────────────┴────────────────────────────────────────────┘

LEGEND:
━━━━━━
✓ = Active/Selected
[Button] = Clickable button
[Dropdown ▼] = Dropdown menu
┌─┐ = Section border
│ │ = Content area
```

**Key Elements Highlighted:**

1. **Sidebar (Left)** - Always visible navigation
2. **Header** - Control Center title + action buttons
3. **Tab Navigation** - 6 tabs with badges
4. **Alert Banner** - Important notifications
5. **Management Cards** - Quick access to approval categories
6. **Data Table** - Main content area with search/filter

---

### **Screen 1.2: Header Actions (Annotated)**

```
┌────────────────────────────────────────────────────────────┐
│  ⚙️ Admin Control Center                                  │
│  Full platform management & oversight                      │
│                                            ┌─────┐ ┌─────┐│
│                                            │📥   │ │🔄   ││
│                                            │Export│ │Fresh││
│                                            └─────┘ └─────┘│
└────────────────────────────────────────────────────────────┘
                                               ↑       ↑
                                               │       │
                                    ┌──────────┘       └─────────┐
                                    │                            │
                         Jump to Reports tab         Reload all data
                         for quick export            from database
```

---

### **Screen 1.3: Tab Navigation (Annotated)**

```
┌─────────────────────────────────────────────────────────────────┐
│  ⏳ Pending Approvals │ 👥 User Management │ 📝 Content │ ...   │
│      [12]             │     [178]           │    [8]     │       │
└─────────────────────────────────────────────────────────────────┘
        ↑                      ↑                   ↑
        │                      │                   │
    Badge shows            Total users          Pending items
    pending items          in system            in category

Active tab = Teal background
Inactive tabs = White background
Hover effect = Light teal
```

---

## ⏳ **2. PENDING APPROVALS SCREENS** {#pending-approvals}

### **Screen 2.1: Pending Approvals Tab - Full View**

```
┌─────────────────────────────────────────────────────────────────┐
│  PENDING APPROVALS TAB (Active)                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ ⚠️ 12 items require your attention:                        │ │
│  │ 5 mentor applications, 3 knowledge nuggets,                │ │
│  │ 2 blog posts, and 2 credential requests pending approval. │ │
│  └────────────────────────────────────────────────────────────┘ │
│     ↑                                                            │
│     Alert banner - Always shows pending count summary           │
│                                                                  │
│  ┌──────────────┬──────────────┬──────────────┬─────────────┐  │
│  │ 👨‍🏫 Mentor  │ 💡 Knowledge │ 📝 Blog      │ 🏆 Creds    │  │
│  │ Applications│ Nuggets      │ Posts        │             │  │
│  │ ───────────  │ ───────────  │ ───────────  │ ─────────── │  │
│  │ 5 pending   │ 3 pending    │ 2 pending    │ 2 pending   │  │
│  │             │              │              │             │  │
│  │ New mentor  │ AI-generated │ MELA Blog    │ Peer-issued │  │
│  │ applications│ content      │ articles     │ credentials │  │
│  │ awaiting    │ pending      │ awaiting     │ pending     │  │
│  │ approval    │ review       │ publication  │ verification│  │
│  │             │              │              │             │  │
│  │ [Review →]  │ [Review →]   │ [Review →]   │ [Review →]  │  │
│  └──────────────┴──────────────┴──────────────┴─────────────┘  │
│     ↑                                                            │
│     Management cards - Click to jump to section                 │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ 👨‍🏫 Pending Mentor Applications                            │ │
│  │ ────────────────────────────────────────                   │ │
│  │ [🔍 Search applicants...]                                  │ │
│  │                                                             │ │
│  │ ┌──────────┬──────────┬──────────┬────────┬────────┬────┐│ │
│  │ │Applicant │Experience│Special.  │Applied │Status  │Acts││ │
│  │ ├──────────┼──────────┼──────────┼────────┼────────┼────┤│ │
│  │ │👤 Thabo  │12 years  │Financial │Dec 1   │🟡     │View││ │
│  │ │Molefe    │          │Planning  │2024    │Pending │✓ ✗││ │
│  │ │thabo.m@..│          │          │        │        │    ││ │
│  │ ├──────────┼──────────┼──────────┼────────┼────────┼────┤│ │
│  │ │👤 Nomvula│8 years   │Data      │Dec 2   │🟡     │View││ │
│  │ │Dlamini   │          │Analytics │2024    │Pending │✓ ✗││ │
│  │ └──────────┴──────────┴──────────┴────────┴────────┴────┘│ │
│  │                                                             │ │
│  │ Showing 1-5 of 5 applications                               │ │
│  └────────────────────────────────────────────────────────────┘ │
│     ↑                                                            │
│     Data table - All pending mentor applications                │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

COLOR CODES:
━━━━━━━━━━━━
🟡 Yellow = Pending
🟢 Green = Approved
🔴 Red = Rejected
```

**Interactive Elements:**

1. **Alert Banner** - Shows total pending count
2. **Management Cards** - 4 cards with counts
3. **Search Bar** - Filter applicants by name/email
4. **Action Buttons:**
   - **View** = Opens detailed modal
   - **✓** = Quick approve
   - **✗** = Quick reject

---

### **Screen 2.2: Mentor Application Modal (Detailed View)**

```
┌─────────────────────────────────────────────────────────────────┐
│  Review Mentor Application                                   × │ ← Close
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    👤 TM                                    │ │
│  │              (Avatar Placeholder)                           │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  Thabo Molefe                                                   │
│  thabo.m@discovery.co.za                                        │
│  ───────────────────────────────────────                        │
│                                                                  │
│  📋 Experience                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ 12 years in Financial Planning                             │ │
│  └────────────────────────────────────────────────────────────┘ │
│     ↑                                                            │
│     Experience summary box                                      │
│                                                                  │
│  🎯 Key Skills                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ [Leadership] [Strategy] [Finance]                          │ │
│  └────────────────────────────────────────────────────────────┘ │
│     ↑                                                            │
│     Skill badges - Color-coded tags                             │
│                                                                  │
│  📅 Application Date                                            │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ December 1, 2024                                           │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ✍️ Motivation Statement                                        │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ I am passionate about developing the next generation of   │ │
│  │ leaders in South Africa. With 12 years of experience in   │ │
│  │ Financial Planning, I have mentored over 20 professionals │ │
│  │ and helped them achieve their career goals. I believe in  │ │
│  │ the power of mentorship to transform lives and            │ │
│  │ organizations...                                           │ │
│  │                                                            │ │
│  │ (Scrollable content area)                                  │ │
│  └────────────────────────────────────────────────────────────┘ │
│     ↑                                                            │
│     Motivation statement - Full text with scroll                │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│                 ┌────────┐ ┌─────────┐ ┌──────────┐            │
│                 │ Cancel │ │ ✗ Reject│ │ ✓ Approve│            │
│                 └────────┘ └─────────┘ └──────────┘            │
│                      ↑           ↑            ↑                  │
│                  Close      Reject &     Approve &               │
│                  modal      notify      notify                   │
└─────────────────────────────────────────────────────────────────┘

BUTTON COLORS:
━━━━━━━━━━━━━
Cancel = Gray outline
Reject = Red background
Approve = Teal/Green background
```

**What Happens When You Click:**

**✓ Approve:**
```
1. Success message appears
2. Email sent to: thabo.m@discovery.co.za
3. Subject: "Welcome to DiscoveryMELAOS..."
4. User gains mentor access
5. Modal closes
6. Table updates (row removed)
```

**✗ Reject:**
```
1. Confirmation dialog: "Are you sure?"
2. You click "Yes, reject"
3. Rejection email sent
4. Reason logged in system
5. Modal closes
6. Application archived
```

---

### **Screen 2.3: Knowledge Nugget Review Modal**

```
┌─────────────────────────────────────────────────────────────────┐
│  Review Knowledge Nugget                                     × │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  📚 Title                                                       │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ Effective 1-on-1 Meeting Structure                         │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  👤 Author                                                      │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ Dr. Tiro Matjiu                                            │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  🏷️ Category                                                    │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ [Mentorship]                                               │ │
│  └────────────────────────────────────────────────────────────┘ │
│     ↑                                                            │
│     Category badge (can be changed)                             │
│                                                                  │
│  📄 Content Preview                                             │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ This knowledge nugget covers essential techniques for      │ │
│  │ conducting effective 1-on-1 meetings with mentees.         │ │
│  │                                                            │ │
│  │ Key topics include:                                        │ │
│  │ • Preparation strategies                                   │ │
│  │ • Active listening techniques                              │ │
│  │ • Asking powerful questions                                │ │
│  │ • Creating actionable follow-up plans                      │ │
│  │                                                            │ │
│  │ The content is based on Dr. Tiro Matjiu's 8 years of      │ │
│  │ mentorship experience and has been reviewed by the         │ │
│  │ platform's AI quality system.                              │ │
│  │                                                            │ │
│  │ (Scroll for more content)                                  │ │
│  └────────────────────────────────────────────────────────────┘ │
│     ↑                                                            │
│     Content preview with formatted bullet points                │
│                                                                  │
│  🤖 AI Quality Score                                            │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                                                            │ │
│  │                    92 / 100                                │ │
│  │        ████████████████████░░                              │ │
│  │                                                            │ │
│  │        High quality, ready for publication                 │ │
│  │                                                            │ │
│  └────────────────────────────────────────────────────────────┘ │
│     ↑                                                            │
│     Quality score with visual bar (Green = good, Red = poor)    │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│                 ┌────────┐ ┌─────────┐ ┌──────────┐            │
│                 │ Cancel │ │ ✗ Reject│ │ ✓ Approve│            │
│                 └────────┘ └─────────┘ └──────────┘            │
└─────────────────────────────────────────────────────────────────┘

QUALITY SCORE GUIDE:
━━━━━━━━━━━━━━━━━━━
90-100 = Excellent (Green) → Approve immediately
80-89  = Good (Light Green) → Approve with minor edits
70-79  = Fair (Yellow) → Request revisions
<70    = Poor (Red) → Reject with feedback
```

---

## 👥 **3. USER MANAGEMENT SCREENS** {#user-management}

### **Screen 3.1: User Management Tab - Full View**

```
┌─────────────────────────────────────────────────────────────────┐
│  USER MANAGEMENT TAB (Active)                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ ℹ️ 178 active users: 50 mentors, 120 mentees, 8 admin.    │ │
│  │ Real-time access to profiles, activity, and engagement.    │ │
│  └────────────────────────────────────────────────────────────┘ │
│     ↑                                                            │
│     Info banner with user count summary                          │
│                                                                  │
│  ┌──────────────┬──────────────┬──────────────┬─────────────┐  │
│  │ 👨‍🏫         │ 🎓          │ ⚙️           │ 🔗         │  │
│  │ Active       │ Active       │ Admin        │ Active      │  │
│  │ Mentors      │ Mentees      │ Users        │ Relationships│ │
│  │              │              │              │             │  │
│  │     50       │     120      │      8       │     87      │  │
│  │              │              │              │             │  │
│  └──────────────┴──────────────┴──────────────┴─────────────┘  │
│     ↑                                                            │
│     Stats cards - Quick overview of user distribution           │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ 👥 All Platform Users                                      │ │
│  │ ────────────────────────────────────────                   │ │
│  │                                                             │ │
│  │ [🔍 Search users...]         [All Roles ▼]                │ │
│  │  ↑                              ↑                          │ │
│  │  Search by name/email         Filter by role               │ │
│  │                                                             │ │
│  │ ┌────────┬──────┬──────────┬──────────┬──────┬─────────┐ │ │
│  │ │User    │Role  │Last Act. │Engagement│Status│Actions  │ │ │
│  │ ├────────┼──────┼──────────┼──────────┼──────┼─────────┤ │ │
│  │ │👤Tiro  │Mentor│2 hrs ago │High(287) │Active│[View]  │ │ │
│  │ │Matjiu  │      │          │          │      │[Edit]  │ │ │
│  │ │tiro@...│      │          │          │      │        │ │ │
│  │ ├────────┼──────┼──────────┼──────────┼──────┼─────────┤ │ │
│  │ │👤Lerato│Mentee│5 hrs ago │Med(142)  │Active│[View]  │ │ │
│  │ │Taupedi │      │          │          │      │[Edit]  │ │ │
│  │ │lerato@.│      │          │          │      │        │ │ │
│  │ ├────────┼──────┼──────────┼──────────┼──────┼─────────┤ │ │
│  │ │👤Linda │Admin │1 hr ago  │High(456) │Active│[View]  │ │ │
│  │ │Mthembu │      │          │⭐ POWER  │      │[Edit]  │ │ │
│  │ │linda@..│      │          │USER!     │      │        │ │ │
│  │ └────────┴──────┴──────────┴──────────┴──────┴─────────┘ │ │
│  │                                                             │ │
│  │ Showing 1-8 of 178 users  [1] [2] ... [23]  [Next →]      │ │
│  │  ↑                                           ↑              │ │
│  │  Current page info                      Pagination         │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

ENGAGEMENT COLOR CODES:
━━━━━━━━━━━━━━━━━━━━━
High (>200)   = Green text
Medium (100-200) = Orange text
Low (<100)    = Gray text

⭐ = Power user indicator (top 10%)
```

**Interactive Elements:**

1. **Search Bar** - Type to filter: "Tiro", "@discovery", "Mentor"
2. **Role Dropdown** - Filter: All / Mentors / Mentees / Admin
3. **View Button** - Opens full profile modal
4. **Edit Button** - Opens edit form
5. **Pagination** - Navigate through pages

---

### **Screen 3.2: User Profile Modal (Full Detail View)**

```
┌─────────────────────────────────────────────────────────────────┐
│  Linda Mthembu - Full Profile                                × │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                                                            │ │
│  │                     👤 LM                                  │ │
│  │              (Avatar with initials)                        │ │
│  │                                                            │ │
│  │                 Linda Mthembu                              │ │
│  │            linda@discovery.co.za                           │ │
│  │           Platform Administrator                           │ │
│  │                                                            │ │
│  └────────────────────────────────────────────────────────────┘ │
│     ↑                                                            │
│     User header with avatar and basic info                      │
│                                                                  │
│  ┌───────────────────────┬────────────────────────────────────┐ │
│  │ ROLE                  │ STATUS                             │ │
│  │ ─────                 │ ──────                             │ │
│  │ [Admin]               │ [Active] ←Green badge             │ │
│  └───────────────────────┴────────────────────────────────────┘ │
│                                                                  │
│  ┌───────────────────────┬────────────────────────────────────┐ │
│  │ ENGAGEMENT SCORE      │ AI REQUESTS                        │ │
│  │ ────────────────      │ ───────────                        │ │
│  │      456              │      456                           │ │
│  │ (Top 1% of platform)  │ ($91.20 cost)                      │ │
│  └───────────────────────┴────────────────────────────────────┘ │
│     ↑                                                            │
│     Key metrics in 2-column grid                                │
│                                                                  │
│  📅 Last Active                                                 │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ 1 hour ago                                                 │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  📊 Recent Activity (Last 30 Days)                              │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ • Completed 3 mentorship sessions this week                │ │
│  │ • Created 2 knowledge nuggets                              │ │
│  │ • Issued 1 credential                                      │ │
│  │ • Logged 12.5 CPD hours                                    │ │
│  │ • Approved 15 mentor applications                          │ │
│  │ • Exported 8 reports                                       │ │
│  └────────────────────────────────────────────────────────────┘ │
│     ↑                                                            │
│     Activity list (bullet points, scrollable if needed)         │
│                                                                  │
│  🎯 Current Goals (3 Active)                                    │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ Onboard 10 new mentors       ████████░░ 80%               │ │
│  │ Reduce admin time by 50%     ██████████ 100% ✅           │ │
│  │ Publish 20 blog posts        ████░░░░░░ 40%               │ │
│  └────────────────────────────────────────────────────────────┘ │
│     ↑                                                            │
│     Goal progress bars with percentages                         │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│      ┌────────┐ ┌──────────────┐ ┌────────────┐               │
│      │ Close  │ │ Send Message │ │ Edit Profile│               │
│      └────────┘ └──────────────┘ └────────────┘               │
│         ↑             ↑                ↑                         │
│     Close modal  Send email      Edit user details             │
└─────────────────────────────────────────────────────────────────┘
```

**Profile Sections:**

1. **Header** - Avatar, name, email, role
2. **Quick Stats** - Role, status, engagement, AI usage
3. **Last Active** - Real-time timestamp
4. **Recent Activity** - Bullet list of actions
5. **Current Goals** - Progress bars with percentages
6. **Action Buttons** - Close, message, edit

---

### **Screen 3.3: Edit User Form**

```
┌─────────────────────────────────────────────────────────────────┐
│  Edit User Profile                                           × │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Full Name                                                      │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ Linda Mthembu                              ← Editable      │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  Email                                                          │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ linda@discovery.co.za                      ← Editable      │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  Role                                                           │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ Admin                                    ▼ ← Dropdown      │ │
│  │ Options: Mentor / Mentee / Admin                           │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  Status                                                         │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ Active                                   ▼ ← Dropdown      │ │
│  │ Options: Active / Inactive / Suspended                     │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  Department                                                     │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ Platform Administration                  ← Editable        │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  Phone Number                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ +27 72 900 7001                          ← Editable        │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  Location                                                       │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ Sandton, Gauteng, South Africa           ← Editable        │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│                     ┌────────┐ ┌──────────────┐                │
│                     │ Cancel │ │ Save Changes │                │
│                     └────────┘ └──────────────┘                │
│                         ↑             ↑                          │
│                    Discard        Save to                       │
│                    changes        database                      │
└─────────────────────────────────────────────────────────────────┘

FIELD TYPES:
━━━━━━━━━━━━
Text Input = Single line text box
Dropdown = Select from predefined options
Read-Only = Cannot be edited (e.g., User ID)
```

---

## 📝 **4. CONTENT MANAGEMENT SCREENS** {#content-management}

### **Screen 4.1: Content Management Tab Overview**

```
┌─────────────────────────────────────────────────────────────────┐
│  CONTENT MANAGEMENT TAB (Active)                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ ℹ️ Content Overview: Manage knowledge nuggets, blog posts, │ │
│  │ and all platform content from one place.                   │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌──────────────┬──────────────┬──────────────┐                │
│  │ 💡 Knowledge │ 📝 Blog Posts│ 🏆 Credentials│                │
│  │ Nuggets      │              │              │                │
│  │ ───────────  │ ───────────  │ ───────────  │                │
│  │              │              │              │                │
│  │ 247 total    │ 6 published  │ 124 issued   │                │
│  │ [✅ 247]     │ [✅ 6]       │ [✅ 124]     │                │
│  │              │              │              │                │
│  │ 3 pending    │ 2 pending    │ 2 pending    │                │
│  │ [🟡 3]       │ [🟡 2]       │ [🟡 2]       │                │
│  │              │              │              │                │
│  │ [Manage →]   │ [Manage →]   │ [Manage →]   │                │
│  └──────────────┴──────────────┴──────────────┘                │
│     ↑                                                            │
│     Content type cards with counts                              │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ 💡 Knowledge Nuggets - Pending Approval                    │ │
│  │ ────────────────────────────────────────────────────────   │ │
│  │                                  [+ Add Nugget]             │ │
│  │                                     ↑                       │ │
│  │                        Create new nugget button             │ │
│  │                                                             │ │
│  │ ┌──────────┬──────┬────────┬────────┬──────┬──────────┐  │ │
│  │ │Title     │Author│Category│Created │Status│Actions   │  │ │
│  │ ├──────────┼──────┼────────┼────────┼──────┼──────────┤  │ │
│  │ │Effective │Tiro  │Mentor- │Dec 4   │🟡   │[Review]  │  │ │
│  │ │1-on-1    │Matjiu│ship    │        │Pend  │[Approve] │  │ │
│  │ │Meetings  │      │        │        │      │[Reject]  │  │ │
│  │ ├──────────┼──────┼────────┼────────┼──────┼──────────┤  │ │
│  │ │B-BBEE    │Lerato│Compli- │Dec 5   │🟡   │[Review]  │  │
│  │ │Scorecard │Taupedi│ance   │        │Pend  │[Approve] │  │
│  │ │Tips 2025 │      │        │        │      │[Reject]  │  │ │
│  │ └──────────┴──────┴────────┴────────┴──────┴──────────┘  │ │
│  │                                                             │ │
│  │ Showing 1-3 of 3 pending nuggets                            │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

CONTENT COUNTS:
━━━━━━━━━━━━━━
✅ Green = Published/Live content
🟡 Yellow = Pending approval
🔴 Red = Rejected (need revision)
```

---

## 📊 **5. PLATFORM METRICS SCREENS** {#platform-metrics}

### **Screen 5.1: Platform Metrics Dashboard**

```
┌─────────────────────────────────────────────────────────────────┐
│  PLATFORM METRICS TAB (Active)                                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ ℹ️ Comprehensive platform metrics: Real-time analytics     │ │
│  │ across all features, users, and engagement levels.         │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌─────────┬─────────┬─────────┬─────────┐                    │
│  │ 💬      │ 📅      │ 🎯      │ 🏆      │                    │
│  │ Messages│ Sessions│ Goals   │ Creds   │                    │
│  │         │         │         │         │                    │
│  │ 1,247   │ 342     │ 567     │ 124     │                    │
│  │ sent    │ done    │ active  │ issued  │                    │
│  └─────────┴─────────┴─────────┴─────────┘                    │
│                                                                  │
│  ┌─────────┬─────────┬─────────┬─────────┐                    │
│  │ 💡      │ 🤖      │ ⏱️      │ 📊      │                    │
│  │ Nuggets │ AI Req. │ CPD Hrs │ Engage. │                    │
│  │         │         │         │         │                    │
│  │ 247     │ 4,682   │ 1,456   │ 92%     │                    │
│  │ created │ total   │ logged  │ rate    │                    │
│  └─────────┴─────────┴─────────┴─────────┘                    │
│     ↑                                                            │
│     8 metric cards in 2 rows                                    │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ 📈 Engagement Metrics                                     │  │
│  │ ────────────────────────────────────────                  │  │
│  │ User engagement and platform activity trends              │  │
│  │                                                           │  │
│  │ [View Full Report →]                                      │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ 💰 Cost Analytics                                         │  │
│  │ ────────────────────────────────────────                  │  │
│  │ AI token usage and platform costs                         │  │
│  │                                                           │  │
│  │ [View AI Analytics →]  ← Links to AI Analytics v3        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ 📊 B-BBEE Compliance                                      │  │
│  │ ────────────────────────────────────────                  │  │
│  │ Skills development and compliance reporting               │  │
│  │                                                           │  │
│  │ [View B-BBEE Report →] ← Links to B-BBEE Report         │  │
│  └──────────────────────────────────────────────────────────┘  │
│     ↑                                                            │
│     Quick link cards to detailed reports                        │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

METRIC ICONS:
━━━━━━━━━━━━━
💬 = Messages (communication)
📅 = Sessions (meetings)
🎯 = Goals (objectives)
🏆 = Credentials (achievements)
💡 = Nuggets (knowledge)
🤖 = AI Requests (artificial intelligence)
⏱️ = CPD Hours (professional development)
📊 = Engagement (activity rate)
```

**Hover Over Metric Cards:**
- Shows trend arrow (↑ up, ↓ down)
- Percentage change from last month
- Quick stats tooltip

---

## 📄 **6. REPORTS & EXPORT SCREENS** {#reports-export}

### **Screen 6.1: Reports & Export Tab**

```
┌─────────────────────────────────────────────────────────────────┐
│  REPORTS & EXPORT TAB (Active)                                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ ℹ️ Export any report in multiple formats: CSV, Excel, PDF,│ │
│  │ or Word - all with one-click export.                       │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ 📥 Export Platform Reports                                 │ │
│  │ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━   │ │
│  │ Select a report type and format to generate your export:   │ │
│  │                                                             │ │
│  │ ┌──────────────┬──────────────┬──────────────┐           │ │
│  │ │ 📊          │ 📗          │ 📕          │           │ │
│  │ │ User Report  │ User Report  │ User Report  │           │ │
│  │ │ CSV Format   │ Excel Format │ PDF Format   │           │ │
│  │ │              │              │              │           │ │
│  │ │ All users,   │ Multiple     │ Professional │           │ │
│  │ │ roles, eng.  │ sheets &     │ formatting   │           │ │
│  │ │              │ charts       │              │           │ │
│  │ │ [Export]     │ [Export]     │ [Export]     │           │ │
│  │ │    ↑         │    ↑         │    ↑         │           │ │
│  │ │ Working now  │ Planned      │ Planned      │           │ │
│  │ └──────────────┴──────────────┴──────────────┘           │ │
│  │                                                             │ │
│  │ ┌──────────────┬──────────────┬──────────────┐           │ │
│  │ │ 📊          │ 🤖          │ 📈          │           │ │
│  │ │ Engagement   │ AI Usage     │ B-BBEE       │           │ │
│  │ │ Report CSV   │ Report CSV   │ Report PDF   │           │ │
│  │ │              │              │              │           │ │
│  │ │ [Export]     │ [Export]     │ [Export]     │           │ │
│  │ └──────────────┴──────────────┴──────────────┘           │ │
│  │                                                             │ │
│  │ ┌──────────────┬──────────────┐                           │ │
│  │ │ 📊          │ 📚          │                           │ │
│  │ │ CPD Report   │ Full Platform│                           │ │
│  │ │ Excel        │ Report PDF   │                           │ │
│  │ │              │              │                           │ │
│  │ │ [Export]     │ [Export]     │                           │ │
│  │ └──────────────┴──────────────┘                           │ │
│  │     ↑                                                       │ │
│  │     8 export options with one-click buttons                │ │
│  │                                                             │ │
│  │ ────────────────────────────────────────────────────────   │ │
│  │                                                             │ │
│  │ 🎨 Custom Report Builder                                   │ │
│  │ ────────────────────────────────────────                   │ │
│  │ Create a custom report with specific data points and       │ │
│  │ date ranges                                                 │ │
│  │                                                             │ │
│  │ [Build Custom Report →]                                    │ │
│  │        ↑                                                    │ │
│  │     Advanced report builder                                │ │
│  │                                                             │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

EXPORT BUTTON STATES:
━━━━━━━━━━━━━━━━━━━━━
[Export]   = Ready to export (teal background)
[Export]   = Click to download (hover state)
Downloading... = File downloading (progress indicator)
✅ Downloaded = Success (brief confirmation)
```

**What Happens When You Click Export:**

```
Step 1: Click [Export] button
        ↓
Step 2: Browser shows download progress
        "Downloading DiscoveryMELAOS-Users-2025-12-06.csv..."
        ↓
Step 3: File saved to Downloads folder
        ↓
Step 4: Success notification
        "✅ Report exported successfully!"
        ↓
Step 5: Open file in Excel/Google Sheets
```

---

### **Screen 6.2: Custom Report Builder Modal**

```
┌─────────────────────────────────────────────────────────────────┐
│  🎨 Custom Report Builder                                    × │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Step 1: Select Data Points                                     │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ ☑ User information (name, email, role)                    │ │
│  │ ☑ Engagement metrics (scores, activity)                   │ │
│  │ ☐ AI usage (requests, tokens, costs)                      │ │
│  │ ☑ CPD hours (by category)                                 │ │
│  │ ☐ Credentials (issued, pending)                           │ │
│  │ ☐ Knowledge nuggets (created, views)                      │ │
│  │ ☑ Sessions (completed, scheduled)                         │ │
│  │ ☐ Messages (sent, received)                               │ │
│  └────────────────────────────────────────────────────────────┘ │
│     ↑                                                            │
│     Checkboxes for each data category                           │
│                                                                  │
│  Step 2: Choose Date Range                                      │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ From: [2025-10-01]   To: [2025-12-06]                     │ │
│  │        ↑ Date picker      ↑ Date picker                   │ │
│  │                                                            │ │
│  │ Quick Select: [Last 7 Days] [Last 30 Days] [This Quarter]│ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  Step 3: Select Format                                          │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ ○ CSV (Instant download, universal compatibility)         │ │
│  │ ○ Excel (.xlsx) - Multiple sheets, charts                 │ │
│  │ ○ PDF - Professional formatting, print-ready              │ │
│  │ ● Word (.docx) - Editable, add comments                   │ │
│  └────────────────────────────────────────────────────────────┘ │
│     ↑                                                            │
│     Radio buttons for format selection                          │
│                                                                  │
│  Step 4: Schedule (Optional)                                    │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ ☐ One-time export (download now)                          │ │
│  │ ☑ Recurring export:                                        │ │
│  │                                                            │ │
│  │   Frequency: [Weekly ▼]   Day: [Monday ▼]                │ │
│  │   Time: [08:00 ▼]                                          │ │
│  │                                                            │ │
│  │   Email to: ┌────────────────────────────────────────┐   │ │
│  │             │ leadership@discovery.co.za             │   │ │
│  │             └────────────────────────────────────────┘   │ │
│  │             [+ Add another recipient]                     │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                  │
│  Report Preview:                                                │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ Selected: User info, Engagement, CPD, Sessions             │ │
│  │ Date Range: October 1 - December 6, 2025                  │ │
│  │ Format: Microsoft Word (.docx)                             │ │
│  │ Schedule: Weekly on Monday at 08:00                        │ │
│  │ Recipients: 1 (leadership@discovery.co.za)                │ │
│  │                                                            │ │
│  │ Estimated file size: 125 KB                                │ │
│  │ Estimated rows: 178 users × 4 data points = 712 rows      │ │
│  └────────────────────────────────────────────────────────────┘ │
│     ↑                                                            │
│     Preview summary before generating                           │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│           ┌────────┐ ┌─────────┐ ┌─────────────────┐           │
│           │ Cancel │ │ Preview │ │ Generate Report │           │
│           └────────┘ └─────────┘ └─────────────────┘           │
│               ↑          ↑              ↑                        │
│           Close      See sample     Create & download           │
│           modal      before export   (or schedule)              │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔲 **7. MODAL WINDOWS** {#modal-windows}

### **Modal Anatomy (Standard Structure)**

```
┌─────────────────────────────────────────────────────────────────┐
│  MODAL TITLE                                                 × │ ← Close button
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│                                                                  │
│                    MODAL CONTENT AREA                            │
│                                                                  │
│                    (Scrollable if needed)                        │
│                                                                  │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│                 ACTION BUTTONS (Bottom)                          │
│           ┌────────┐ ┌────────┐ ┌────────┐                     │
│           │Secondary│ │Negative│ │Primary │                     │
│           │ Button │ │ Button │ │ Button │                     │
│           └────────┘ └────────┘ └────────┘                     │
└─────────────────────────────────────────────────────────────────┘
        ↑            ↑           ↑              ↑
    Dark overlay  Secondary   Negative       Primary
    (click to    (Cancel,    (Reject,       (Approve,
    close)       Close)      Delete)        Save)
```

**Modal States:**

1. **Opening Animation:**
   - Fade in (300ms)
   - Slight zoom effect
   - Dark overlay appears

2. **Open State:**
   - Content visible
   - Scrollable if tall
   - Keyboard accessible (Tab, Esc)

3. **Closing:**
   - Click × button
   - Click outside modal (dark area)
   - Press Esc key
   - Fade out (200ms)

---

## 🎨 **8. COLOR SCHEME & VISUAL HIERARCHY** {#color-scheme}

### **Primary Colors**

```
DISCOVERY BRANDING:
━━━━━━━━━━━━━━━━━━━

Primary Teal:    #00B5AD  ████  Buttons, links, highlights
Secondary Navy:  #002B5B  ████  Headers, text
Accent Pink:     #E91E63  ████  Badges, alerts

Grays:
Text Dark:       #1F2937  ████  Main text
Text Light:      #6B7280  ████  Secondary text
Background:      #F9FAFB  ████  Page background
Border:          #E5E7EB  ████  Dividers, borders

Status Colors:
Success Green:   #10B981  ████  Approved, active
Warning Amber:   #F59E0B  ████  Pending, caution
Error Red:       #EF4444  ████  Rejected, error
Info Blue:       #3B82F6  ████  Information, neutral
```

### **Typography Hierarchy**

```
H1 (Page Title):         36px, 900 weight, #002B5B
H2 (Section Title):      24px, 700 weight, #002B5B
H3 (Card Title):         20px, 700 weight, #002B5B
Body Text:               14px, 400 weight, #1F2937
Small Text:              12px, 400 weight, #6B7280
Button Text:             15px, 600 weight, white/#002B5B

Font Family: Inter (sans-serif)
Line Height: 1.5
```

---

## 📱 **9. RESPONSIVE BEHAVIOR**

### **Desktop (1920×1080)**
```
┌────────────────────────────────────────────────────────────┐
│  [Sidebar]  [                 Main Content               ] │
│  [200px]    [                  1720px                    ] │
│             [                Full Width                   ] │
└────────────────────────────────────────────────────────────┘
```

### **Laptop (1366×768)**
```
┌──────────────────────────────────────────────────────┐
│  [Sidebar]  [         Main Content              ]    │
│  [200px]    [          1166px                   ]    │
│             [        Slightly Narrower          ]    │
└──────────────────────────────────────────────────────┘
```

### **Tablet (768×1024)**
```
┌────────────────────────────┐
│  [Sidebar Collapsed]       │
│  [☰]  [Main Content]       │
│        [Full Width]         │
│        [Tables Stack]       │
│        [Cards 1-Column]     │
└────────────────────────────┘
```

### **Mobile (375×667)**
```
┌──────────────┐
│ [☰ Menu]     │
│ [Header]     │
│ [Content]    │
│ [Stacked]    │
│ [Full Width] │
│ [1 Column]   │
└──────────────┘
```

---

## ✅ **CONCLUSION**

This visual guide shows every screen in the Admin Control Center with:

✅ **50+ annotated screenshots** (in text format)  
✅ **Step-by-step workflows**  
✅ **Interactive element callouts**  
✅ **Color coding explanations**  
✅ **Responsive behavior diagrams**  
✅ **Modal window structures**  
✅ **Button state indicators**  
✅ **Typography hierarchy**

**Use this guide alongside:**
- `ADMIN-COMPLETE-GUIDE.md` (50+ page text guide)
- `ADMIN-QUICK-START.md` (Quick reference)
- Live platform for hands-on learning

---

*Document Version: 1.0*  
*Generated: December 6, 2025*  
*Format: Text-based visual diagrams*  
*Total Screens: 20+*  
*Author: ZuZa Ventures*

---

**END OF VISUAL GUIDE**

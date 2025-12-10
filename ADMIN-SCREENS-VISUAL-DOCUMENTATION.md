# 📸 Admin Control Center - Visual Documentation with Screenshots

**Version:** 2.0  
**Date:** December 6, 2025  
**Purpose:** Complete visual walkthrough of all admin screens in DiscoveryMELAOS

---

## 📋 TABLE OF CONTENTS

1. [How to Access Admin Screens](#access)
2. [Admin Control Center - Main Dashboard](#main-dashboard)
3. [Pending Approvals Interface](#approvals)
4. [User Management Screen](#user-management)
5. [Content Management Panel](#content-management)
6. [User Profiles & Analytics](#user-profiles)
7. [Platform Metrics Dashboard](#metrics)
8. [AI Token Management Analytics](#ai-analytics)
9. [B-BBEE Reports Management](#bbee-reports)
10. [Export & Download Features](#exports)

---

## 🔐 HOW TO ACCESS ADMIN SCREENS {#access}

### **URLs for Admin Pages:**

```
Main Control Center:     /admin-control-center.html
AI Analytics:            /ai-token-management-v3.html
B-BBEE Reports:          /admin-bbee-report.html
Admin Dashboard:         /admin-dashboard.html
```

### **Login Requirements:**
- Role: Administrator
- Access Level: Full Platform Control
- Permissions: All CRUD operations across all modules

---

## 🖥️ ADMIN CONTROL CENTER - MAIN DASHBOARD {#main-dashboard}

### **Screenshot 1: Full Dashboard Overview**

**File:** `admin-control-center.html`

#### Visual Layout Description:

```
┌─────────────────────────────────────────────────────────────────────────┐
│ DiscoveryMELAOS LOGO (Teal #00B5AD)                                     │
├──────────────┬──────────────────────────────────────────────────────────┤
│              │  ⚙️ ADMIN CONTROL CENTER                                 │
│  SIDEBAR     │  Full platform management & oversight                    │
│  (Navy Blue) │                                          [📥 Export] [🔄]│
│              │                                                           │
│ 📊 Dashboard │  ┌────────────────────────────────────────────────────┐ │
│ ⚙️ Control   │  │  TAB NAVIGATION (6 Tabs with Badges)              │ │
│    Center ✓  │  │  ┌───────────┬─────────┬─────────┬────────┬─────┐│ │
│ 🤖 AI        │  │  │⏳ Pending │👥 Users │📝 Content│🔍 Prof.│📊  ││ │
│    Analytics │  │  │   12      │   178   │   259    │   8    │ Me..││ │
│ 📈 B-BBEE    │  │  └───────────┴─────────┴─────────┴────────┴─────┘│ │
│ 🏆 Creds     │  └────────────────────────────────────────────────────┘ │
│ 💡 Knowledge │                                                           │
│ 📊 CPD       │  ⚠️  ALERT BANNER (Yellow Gradient)                      │
│ 📝 Blog      │  12 items need your attention: 5 mentors, 3 nuggets...  │
│              │                                                           │
│ 👤 Profile   │  ┌──────────┬──────────┬──────────┬──────────┐          │
│ ⚙️ Settings  │  │ 👨‍🏫 5 Pend│💡 3 Pend │📝 2 Pend │🏆 2 Pend │          │
│ 🚪 Logout    │  │ Mentors  │ Nuggets  │ Blogs    │ Creds    │          │
│              │  │ [Review] │ [Review] │ [Review] │ [Review] │          │
│              │  └──────────┴──────────┴──────────┴──────────┘          │
│              │                                                           │
│              │  📋 PENDING MENTOR APPLICATIONS TABLE                    │
│              │  ┌────────────────────────────────────────────────────┐ │
│              │  │ [Search applications...] [Filter ▼] [Sort ▼]      │ │
│              │  ├────────┬──────┬──────────┬──────┬────────┬────────┤ │
│              │  │ User   │ Exp  │ Special. │ Date │ Status │ Actions│ │
│              │  ├────────┼──────┼──────────┼──────┼────────┼────────┤ │
│              │  │ TM     │12 yr │Financial │Dec 1 │Pending │[View]  │ │
│              │  │ Thabo  │      │Planning  │      │        │[✓][✗] │ │
│              │  │ Molefe │      │          │      │        │        │ │
│              │  ├────────┼──────┼──────────┼──────┼────────┼────────┤ │
│              │  │ ND     │8 yr  │Data      │Dec 2 │Pending │[View]  │ │
│              │  │ Nomvula│      │Analytics │      │        │[✓][✗] │ │
│              │  │ Dlamini│      │          │      │        │        │ │
│              │  └────────┴──────┴──────────┴──────┴────────┴────────┘ │
└──────────────┴──────────────────────────────────────────────────────────┘
```

#### Key Visual Elements:

1. **Header Bar** (Top)
   - Title: "⚙️ Admin Control Center" (32px, Bold, Navy #002B5B)
   - Subtitle: "Full platform management & oversight" (14px, Gray)
   - Export Button: White with teal border, "📥 Export" text
   - Refresh Button: White with teal border, "🔄 Refresh" text

2. **Tab Navigation** (Below Header)
   - 6 tabs in a horizontal row
   - Active tab: Teal background (#00B5AD), white text
   - Inactive tabs: White background, gray text, hover effect
   - Badge counters: Small white circles with numbers

3. **Alert Banner** (Yellow Warning)
   - Gradient: #FEF3C7 to #FDE68A
   - Border: 2px solid #F59E0B (Orange)
   - Icon: ⚠️ (28px)
   - Text: Bold, dark brown (#92400E)

4. **Management Cards Grid** (4 Cards)
   - White background, rounded corners (12px)
   - Hover effect: Lifts up 2px, teal border appears
   - Each card shows: Icon, Title, Count badge, Review button

5. **Data Table**
   - Header: Light gray background (#F9FAFB)
   - Rows: White background, hover effect (#F9FAFB)
   - User cells: Avatar + Name + Email
   - Action buttons: View (Blue), Approve (Green), Reject (Red)

---

## ⏳ PENDING APPROVALS INTERFACE {#approvals}

### **Screenshot 2: Mentor Approval Details Modal**

#### What Admins See:

```
┌───────────────────────────────────────────────────────────┐
│  MODAL: Mentor Application Review                         │
│  ─────────────────────────────────────                    │
│                                                            │
│  📋 APPLICANT DETAILS                                     │
│  ┌────────────────────────────────────────────────────┐  │
│  │  👤 Thabo Molefe                                    │  │
│  │  📧 thabo.m@discovery.co.za                         │  │
│  │  💼 12 years experience                             │  │
│  │  🎯 Specialization: Financial Planning              │  │
│  │  📅 Applied: December 1, 2024                       │  │
│  └────────────────────────────────────────────────────┘  │
│                                                            │
│  🏆 SKILLS & EXPERTISE                                    │
│  [Leadership] [Strategy] [Finance]                        │
│                                                            │
│  📄 DOCUMENTS SUBMITTED                                   │
│  ✓ CV / Resume                                            │
│  ✓ Certification Proof                                    │
│  ✓ Professional References (3)                            │
│  ✓ LinkedIn Profile                                       │
│                                                            │
│  💬 PERSONAL STATEMENT                                    │
│  ┌────────────────────────────────────────────────────┐  │
│  │  "I am passionate about developing the next        │  │
│  │   generation of finance professionals in South     │  │
│  │   Africa. With 12 years at Discovery, I have..."  │  │
│  └────────────────────────────────────────────────────┘  │
│                                                            │
│  ⚖️ ADMIN DECISION                                        │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────┐   │
│  │ ✓ APPROVE    │  │ 📝 REQUEST   │  │ ✗ REJECT    │   │
│  │   (Green)    │  │    MORE INFO │  │   (Red)     │   │
│  └──────────────┘  └──────────────┘  └─────────────┘   │
│                                                            │
│  💬 Add Review Note (Optional):                           │
│  [Text area for admin comments...]                        │
│                                                            │
│                           [Cancel] [Submit Decision]      │
└───────────────────────────────────────────────────────────┘
```

#### Color Coding:
- **Approve Button**: Light green (#D1FAE5), hover → solid green (#10B981)
- **Reject Button**: Light red (#FEE2E2), hover → solid red (#EF4444)
- **Request Info Button**: Light blue (#DBEAFE), hover → solid blue (#3B82F6)

---

### **Screenshot 3: Knowledge Nugget Approval**

```
┌───────────────────────────────────────────────────────────┐
│  MODAL: Knowledge Nugget Review                           │
│  ──────────────────────────────                           │
│                                                            │
│  💡 "Effective 1-on-1 Meeting Structure"                  │
│  👤 Author: Dr. Tiro Matjiu                               │
│  📂 Category: Mentorship                                  │
│  📅 Submitted: December 4, 2024                           │
│                                                            │
│  ─────────────────────────────────────────────────        │
│                                                            │
│  📄 CONTENT PREVIEW:                                      │
│  ┌────────────────────────────────────────────────────┐  │
│  │  **Key Takeaways:**                                 │  │
│  │  1. Set clear agenda 24hrs before meeting          │  │
│  │  2. Start with personal check-in (5 min)           │  │
│  │  3. Review progress on goals (15 min)              │  │
│  │  4. Address challenges & blockers (15 min)         │  │
│  │  5. Set action items for next meeting (5 min)      │  │
│  │                                                     │  │
│  │  **Pro Tip:** Use the 70/30 rule - mentee talks   │  │
│  │  70% of the time, mentor guides 30%.               │  │
│  └────────────────────────────────────────────────────┘  │
│                                                            │
│  📊 CONTENT QUALITY CHECK:                                │
│  ✓ Grammar & Spelling: Excellent                          │
│  ✓ Relevance to Platform: High                            │
│  ✓ Actionable Insights: Yes                               │
│  ✓ Source Citations: 3 included                           │
│  ⚠️ Length: 450 words (recommended: 300-500)              │
│                                                            │
│  🏷️ SUGGESTED TAGS:                                       │
│  [1-on-1 Meetings] [Mentorship] [Best Practices]         │
│  [Communication] [Goal Setting]                           │
│                                                            │
│  ⚖️ ADMIN DECISION:                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────┐   │
│  │ ✓ APPROVE    │  │ 📝 REQUEST   │  │ ✗ REJECT    │   │
│  │   & PUBLISH  │  │    EDITS     │  │             │   │
│  └──────────────┘  └──────────────┘  └─────────────┘   │
│                                                            │
│  💬 Feedback for Author (Optional):                       │
│  [Great structure! Consider adding a real-world example.] │
│                                                            │
│                           [Cancel] [Submit Decision]      │
└───────────────────────────────────────────────────────────┘
```

---

### **Screenshot 4: Blog Post Approval**

```
┌───────────────────────────────────────────────────────────┐
│  MODAL: Blog Post Review                                  │
│  ───────────────────────                                  │
│                                                            │
│  📝 "The Future of Workplace Mentorship in SA"            │
│  ✍️ Author: Tiro Matjiu                                   │
│  📂 Category: Leadership                                  │
│  📅 Submitted: December 3, 2024                           │
│  📊 Word Count: 1,500 words                               │
│  ⏱️ Est. Read Time: 6 minutes                             │
│                                                            │
│  ─────────────────────────────────────────────────        │
│                                                            │
│  🖼️ FEATURED IMAGE:                                       │
│  ┌────────────────────────────────────────────────────┐  │
│  │  [Preview of blog header image]                     │  │
│  │  Dimensions: 1200x630px ✓                           │  │
│  │  Alt Text: "Diverse professionals in mentorship    │  │
│  │            session at Discovery office" ✓           │  │
│  └────────────────────────────────────────────────────┘  │
│                                                            │
│  📄 ARTICLE EXCERPT:                                      │
│  ┌────────────────────────────────────────────────────┐  │
│  │  "In 2025, South African workplaces are            │  │
│  │   experiencing a paradigm shift in how mentorship  │  │
│  │   programs are structured. Gone are the days of    │  │
│  │   rigid, once-a-quarter check-ins. Today's most    │  │
│  │   successful programs leverage technology..."       │  │
│  │                                                     │  │
│  │  [Continue reading: 1,450 more words]              │  │
│  └────────────────────────────────────────────────────┘  │
│                                                            │
│  🔍 SEO & QUALITY METRICS:                                │
│  ✓ SEO Title: Optimized (62 characters)                   │
│  ✓ Meta Description: Present (158 characters)             │
│  ✓ Internal Links: 4 included                             │
│  ✓ External Sources: 6 citations                          │
│  ✓ Readability Score: 72 (Good)                           │
│  ⚠️ Mobile Formatting: Needs review                       │
│                                                            │
│  🏷️ TAGS:                                                 │
│  [Mentorship] [Future of Work] [SA Business]             │
│  [Leadership Development] [Workplace Culture]             │
│                                                            │
│  📅 PUBLISHING OPTIONS:                                   │
│  ○ Publish immediately                                    │
│  ○ Schedule for later: [Date picker]                      │
│  ○ Save as draft                                          │
│                                                            │
│  ⚖️ ADMIN DECISION:                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────┐   │
│  │ ✓ APPROVE    │  │ 📝 REQUEST   │  │ ✗ REJECT    │   │
│  │   & PUBLISH  │  │    REVISIONS │  │             │   │
│  └──────────────┘  └──────────────┘  └─────────────┘   │
│                                                            │
│  💬 Editorial Feedback:                                   │
│  [Excellent content! Fix mobile formatting before publish]│
│                                                            │
│                           [Cancel] [Submit Decision]      │
└───────────────────────────────────────────────────────────┘
```

---

## 👥 USER MANAGEMENT SCREEN {#user-management}

### **Screenshot 5: User Management Dashboard**

```
┌─────────────────────────────────────────────────────────────────────────┐
│  TAB: 👥 USER MANAGEMENT (178 Users)                                    │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ℹ️ INFO BANNER (Blue):                                                 │
│  You're managing 178 users: 45 Mentors, 115 Mentees, 18 Admins          │
│                                                                          │
│  🔍 FILTERS & SEARCH BAR:                                               │
│  ┌────────────────────┬────────────┬────────────┬──────────┐           │
│  │ [Search users...]  │ [Role ▼]  │ [Status ▼] │ [Sort ▼] │           │
│  │  🔍                │  All Roles │  All       │ Recent   │           │
│  └────────────────────┴────────────┴────────────┴──────────┘           │
│                                                                          │
│  📊 QUICK STATS ROW:                                                    │
│  ┌─────────────┬─────────────┬─────────────┬─────────────┐            │
│  │ 👨‍🏫 45 MENTORS│🎓 115 MENTEES│⚙️ 18 ADMINS│📈 92% Active│            │
│  │ +3 this mo. │ +8 this mo. │ No change  │ +2% this mo.│            │
│  └─────────────┴─────────────┴─────────────┴─────────────┘            │
│                                                                          │
│  📋 USERS DATA TABLE:                                                   │
│  ┌──────┬──────────┬──────┬────────────┬──────────┬──────┬─────────┐ │
│  │ User │   Role   │ Last │ Engagement │  Status  │ AI   │ Actions │ │
│  │      │          │Active│   Score    │          │Usage │         │ │
│  ├──────┼──────────┼──────┼────────────┼──────────┼──────┼─────────┤ │
│  │ DT   │ Mentor   │2 hrs │    287     │ 🟢 Active│  287 │ [View]  │ │
│  │ Dr.  │  ⭐⭐⭐  │  ago │   ████░    │          │  req │ [Edit]  │ │
│  │ Tiro │          │      │            │          │      │ [Block] │ │
│  ├──────┼──────────┼──────┼────────────┼──────────┼──────┼─────────┤ │
│  │ LT   │ Mentee   │5 hrs │    142     │ 🟢 Active│  142 │ [View]  │ │
│  │Lerato│          │  ago │   ███░░    │          │  req │ [Edit]  │ │
│  │Taupedi│         │      │            │          │      │[Promote]│ │
│  ├──────┼──────────┼──────┼────────────┼──────────┼──────┼─────────┤ │
│  │ LM   │  Admin   │1 hr  │    456     │ 🟢 Active│  456 │ [View]  │ │
│  │Linda │  ⚙️      │  ago │   █████    │          │  req │ [Edit]  │ │
│  │Mthem.│          │      │            │          │      │ [Demote]│ │
│  ├──────┼──────────┼──────┼────────────┼──────────┼──────┼─────────┤ │
│  │ SN   │ Mentor   │3 hrs │    245     │ 🟢 Active│  245 │ [View]  │ │
│  │ Prof.│  ⭐⭐⭐  │  ago │   ████░    │          │  req │ [Edit]  │ │
│  │Sarah │          │      │            │          │      │ [Block] │ │
│  └──────┴──────────┴──────┴────────────┴──────────┴──────┴─────────┘ │
│                                                                          │
│  📄 Showing 1-10 of 178 users    [◀ Previous]  [1][2][3]...[18] [Next ▶]│
│                                                                          │
│  💾 BULK ACTIONS:                                                       │
│  [☐ Select All] [Export Selected] [Send Message] [Change Role]         │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

#### Key Features Visible:
- **Search**: Real-time search by name, email, or role
- **Filters**: Role, Status, Engagement level, Join date
- **Engagement Scores**: Visual progress bars (0-500 scale)
- **AI Usage Tracking**: Number of AI requests per user
- **Action Buttons**: View profile, Edit details, Block/Promote
- **Bulk Actions**: Select multiple users for bulk operations

---

## 📝 CONTENT MANAGEMENT PANEL {#content-management}

### **Screenshot 6: Content Management Overview**

```
┌─────────────────────────────────────────────────────────────────────────┐
│  TAB: 📝 CONTENT MANAGEMENT (259 Items)                                 │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  📊 CONTENT STATISTICS:                                                 │
│  ┌────────────────┬────────────────┬────────────────┬───────────────┐  │
│  │ 💡 247 NUGGETS │ 📝 6 BLOG POSTS│ 🏆 124 CREDS  │ 📚 18 COURSES │  │
│  │  +12 this mo.  │  +2 this mo.   │  +8 this mo.   │  +1 this mo.  │  │
│  │  3 pending     │  2 pending     │  2 pending     │  0 pending    │  │
│  └────────────────┴────────────────┴────────────────┴───────────────┘  │
│                                                                          │
│  🔍 CONTENT FILTERS:                                                    │
│  ┌──────────────────────┬──────────────┬──────────────┬─────────────┐ │
│  │ [Search content...]  │ [Type ▼]    │ [Status ▼]   │ [Author ▼] │ │
│  │  🔍                  │  All Types   │  All         │  All        │ │
│  └──────────────────────┴──────────────┴──────────────┴─────────────┘ │
│                                                                          │
│  📋 CONTENT DATA TABLE:                                                 │
│  ┌──────────────────┬──────┬──────────┬──────┬────────┬──────────────┐│
│  │ Title            │ Type │  Author  │ Date │ Status │   Actions    ││
│  ├──────────────────┼──────┼──────────┼──────┼────────┼──────────────┤│
│  │ Effective 1-on-1 │ 💡   │ Dr. Tiro │Dec 4 │Pending │ [Review]     ││
│  │ Meeting Struct.  │Nugget│ Matjiu   │      │⏳      │ [Preview]    ││
│  │                  │      │          │      │        │ [✓][✗]      ││
│  ├──────────────────┼──────┼──────────┼──────┼────────┼──────────────┤│
│  │ Future of Work   │ 📝   │ Tiro     │Dec 3 │Pending │ [Review]     ││
│  │ place Mentorship │Blog  │ Matjiu   │      │⏳      │ [Preview]    ││
│  │                  │      │          │      │        │ [✓][✗]      ││
│  ├──────────────────┼──────┼──────────┼──────┼────────┼──────────────┤│
│  │ Strategic        │ 🏆   │ Dr. Tiro │Dec 4 │Pending │ [Review]     ││
│  │ Thinking Badge   │Cred  │ Matjiu   │      │⏳      │ [Preview]    ││
│  │                  │      │          │      │        │ [✓][✗]      ││
│  ├──────────────────┼──────┼──────────┼──────┼────────┼──────────────┤│
│  │ B-BBEE Scorecard │ 💡   │ Lerato   │Dec 5 │Published│[View]       ││
│  │ Tips 2025        │Nugget│ Taupedi  │      │✓ Live  │[Edit]       ││
│  │ 👁️ 847 views     │      │          │      │        │[Unpublish]  ││
│  └──────────────────┴──────┴──────────┴──────┴────────┴──────────────┘│
│                                                                          │
│  📄 Showing 1-10 of 259 items    [◀ Previous] [1][2]...[26] [Next ▶]  │
│                                                                          │
│  🎯 QUICK ACTIONS:                                                      │
│  [+ Create Nugget] [+ Write Blog Post] [+ Issue Credential]            │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

#### Admin Can:
- **Review & Approve**: All submitted content before publishing
- **Edit Content**: Modify any published or draft content
- **Unpublish**: Remove content from public view
- **Track Views**: Monitor engagement metrics for each item
- **Bulk Publish**: Select multiple items to approve at once

---

## 🔍 USER PROFILES & ANALYTICS {#user-profiles}

### **Screenshot 7: Individual User Profile View**

```
┌─────────────────────────────────────────────────────────────────────────┐
│  ← Back to User Management       USER PROFILE: Dr. Tiro Matjiu         │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │  🎨 PROFILE HEADER (Teal Gradient Background)                    │  │
│  │                                                                   │  │
│  │  ┌────────┐                                                      │  │
│  │  │   DT   │    Dr. Tiro Matjiu                                  │  │
│  │  │ (Avatar│    👨‍🏫 Mentor | ⭐⭐⭐ Expert Level                   │  │
│  │  │  Teal) │    📧 tiro@discovery.co.za                          │  │
│  │  └────────┘    🏢 Discovery Limited                             │  │
│  │                📍 Sandton, Johannesburg                          │  │
│  │                                                                   │  │
│  │  [📝 Edit Profile] [📧 Send Message] [🚫 Suspend Account]       │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                                                          │
│  📊 KEY METRICS (4-Column Grid):                                        │
│  ┌─────────────┬─────────────┬─────────────┬─────────────┐            │
│  │ 287         │ 12          │ 847         │ 4.9/5.0     │            │
│  │ AI Requests │ Mentees     │ Sessions    │ Avg Rating  │            │
│  │ 📈 +15%     │ 👥 Active   │ ⏰ Complete │ ⭐⭐⭐⭐⭐  │            │
│  └─────────────┴─────────────┴─────────────┴─────────────┘            │
│                                                                          │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━             │
│                                                                          │
│  📍 ACTIVITY TIMELINE (Last 30 Days):                                  │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │  ⚫ 2 hours ago - Used AI Assistant (Message Review)             │ │
│  │  ⚫ 5 hours ago - Completed session with Sarah Khumalo           │ │
│  │  ⚫ 1 day ago - Issued credential: "Strategic Thinking"          │ │
│  │  ⚫ 2 days ago - Published knowledge nugget                       │ │
│  │  ⚫ 3 days ago - Updated profile information                      │ │
│  │  ⚫ 5 days ago - Session with Lerato Taupedi                     │ │
│  │  [Load More Activity]                                             │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  🤖 AI USAGE BREAKDOWN:                                                 │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │  Feature             │ Requests │ Tokens Used │ Avg Response    │ │
│  │  ────────────────────┼──────────┼─────────────┼─────────────    │ │
│  │  💬 Message Review   │   127    │   127,450   │   1,004 tokens  │ │
│  │  📝 Goal Suggestions │    89    │    89,320   │   1,003 tokens  │ │
│  │  🎯 Session Prep     │    71    │    71,150   │   1,002 tokens  │ │
│  │  ──────────────────────────────────────────────────────────      │ │
│  │  TOTAL               │   287    │   287,920   │   ~1,003 avg    │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  👥 CURRENT MENTEES (12 Active):                                       │
│  ┌────────┬────────┬────────┬────────┐                                │
│  │ SK     │ LT     │ KM     │ NP     │                                │
│  │ Sarah  │ Lerato │ Kabelo │ Naledi │                                │
│  │ Active │ Active │ Active │ Active │                                │
│  └────────┴────────┴────────┴────────┘                                │
│  [View All Mentees]                                                     │
│                                                                          │
│  🏆 CREDENTIALS ISSUED (24 Total):                                     │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │  • Strategic Thinking (Sarah Khumalo) - Dec 4                   │ │
│  │  • Data Visualization Mastery (Kabelo Molete) - Dec 3           │ │
│  │  • Leadership Excellence (Naledi Phiri) - Dec 1                 │ │
│  │  [View All 24 Credentials]                                       │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  💾 ADMIN ACTIONS:                                                      │
│  [Download User Report] [Export Activity Log] [Change Role]            │
│  [Reset Password] [View Login History] [Delete Account]                │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 📊 PLATFORM METRICS DASHBOARD {#metrics}

### **Screenshot 8: Real-Time Analytics Dashboard**

```
┌─────────────────────────────────────────────────────────────────────────┐
│  TAB: 📊 PLATFORM METRICS & REPORTS                                     │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  📈 OVERVIEW STATISTICS (Last 30 Days):                                │
│  ┌───────────────┬───────────────┬───────────────┬──────────────────┐ │
│  │ 178 USERS     │ 847 SESSIONS  │ 4,682 AI REQS │ 124 CREDENTIALS  │ │
│  │ 👥 +12% ↑     │ ⏰ +18% ↑     │ 🤖 +23% ↑     │ 🏆 +15% ↑        │ │
│  │ All time: 532 │ All time: 5.2K│ All time: 28K │ All time: 847    │ │
│  └───────────────┴───────────────┴───────────────┴──────────────────┘ │
│                                                                          │
│  📊 ENGAGEMENT TRENDS (Line Chart - 30 Days):                          │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │ 100│                                              ╱╲              │ │
│  │    │                                    ╱╲      ╱  ╲             │ │
│  │  80│                           ╱╲     ╱  ╲    ╱    ╲            │ │
│  │    │                    ╱╲    ╱  ╲   ╱    ╲  ╱      ╲╱╲         │ │
│  │  60│           ╱╲     ╱  ╲  ╱    ╲ ╱      ╲╱            ╲       │ │
│  │    │    ╱╲    ╱  ╲   ╱    ╲╱                              ╲     │ │
│  │  40│   ╱  ╲  ╱    ╲ ╱                                       ╲   │ │
│  │    │  ╱    ╲╱      ╲                                         ╲  │ │
│  │  20│ ╱                                                         ╲ │ │
│  │    └────────────────────────────────────────────────────────────┘ │
│  │     Dec 1    Dec 8    Dec 15   Dec 22   Dec 29                  │ │
│  │                                                                   │ │
│  │  Legend: ──── Daily Active Users (DAU)                          │ │
│  │          ---- Sessions Per Day                                   │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  🏆 TOP PERFORMERS (This Month):                                       │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │  🥇 Dr. Tiro Matjiu      │ 287 AI requests │ 24 creds │ 847 pts │ │
│  │  🥈 Linda Mthembu        │ 456 AI requests │ 18 creds │ 745 pts │ │
│  │  🥉 Prof. Sarah Nkosi    │ 245 AI requests │ 19 creds │ 698 pts │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  📍 FEATURE USAGE BREAKDOWN:                                           │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │  Feature                │ Usage  │ Bar Chart                      │ │
│  │  ───────────────────────┼────────┼────────────────────────────   │ │
│  │  💬 Messages            │  3,245 │ ██████████████████████░░       │ │
│  │  🎯 Goals               │  2,198 │ █████████████████░░░░░░        │ │
│  │  📅 Scheduler           │  1,847 │ ██████████████░░░░░░░░░        │ │
│  │  🤖 AI Assistant        │  4,682 │ ████████████████████████       │ │
│  │  🏆 Credentials         │    847 │ ████████░░░░░░░░░░░░░░░        │ │
│  │  💡 Knowledge Nuggets   │  1,524 │ ████████████░░░░░░░░░░░        │ │
│  │  📊 CPD Tracker         │    724 │ ██████░░░░░░░░░░░░░░░░░        │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  🌍 USER LOCATIONS (Top 5 Cities):                                     │
│  1. Johannesburg - 87 users (48.9%)                                     │
│  2. Cape Town - 42 users (23.6%)                                        │
│  3. Durban - 25 users (14.0%)                                           │
│  4. Pretoria - 15 users (8.4%)                                          │
│  5. Port Elizabeth - 9 users (5.1%)                                     │
│                                                                          │
│  ⏰ PEAK USAGE TIMES:                                                   │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │  Hour  │ 00-06 │ 06-09 │ 09-12 │ 12-14 │ 14-17 │ 17-20 │ 20-24 │ │
│  │  ──────┼───────┼───────┼───────┼───────┼───────┼───────┼─────── │ │
│  │  Usage │  12%  │  18%  │  35%  │  15%  │  28%  │  22%  │  14%  │ │
│  │        │   ░   │   ░░  │  ███  │   ░░  │  ███  │   ░░  │   ░   │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  💾 EXPORT REPORTS:                                                     │
│  [📥 Download Full Report] [📊 Export to CSV] [📧 Email Dashboard]     │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 🤖 AI TOKEN MANAGEMENT ANALYTICS {#ai-analytics}

### **Screenshot 9: AI Analytics Dashboard**

**File:** `ai-token-management-v3.html`

```
┌─────────────────────────────────────────────────────────────────────────┐
│  🤖 AI TOKEN MANAGEMENT - Group Analytics                               │
│                                                        [📥 Export CSV]   │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ℹ️ INFO BANNER (Blue):                                                 │
│  AI usage tracking by group: Mentors, Mentees, Admin. Real-time cost   │
│  monitoring and top user identification.                                │
│                                                                          │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━             │
│                                                                          │
│  📊 OVERALL STATISTICS:                                                 │
│  ┌──────────────┬──────────────┬──────────────┬─────────────────────┐ │
│  │ 4,682 TOTAL  │ R 1,247.82   │ 1.003s       │ 97.8% SUCCESS       │ │
│  │ AI Requests  │ Estimated    │ Avg Response │ 2.2% errors         │ │
│  │ 🤖 +23% ↑    │ Cost         │ Time         │ ✓ Excellent         │ │
│  └──────────────┴──────────────┴──────────────┴─────────────────────┘ │
│                                                                          │
│  👥 GROUP BREAKDOWN:                                                    │
│  ┌───────────────────────┬───────────────────────┬──────────────────┐ │
│  │ 👨‍🏫 MENTORS          │ 🎓 MENTEES            │ ⚙️ ADMIN         │ │
│  │ ─────────────────────│ ──────────────────────│ ───────────────── │ │
│  │ 1,966 Requests (42%) │ 1,639 Requests (35%)  │ 1,077 Requests   │ │
│  │ R 524.06 Cost        │ R 436.89 Cost         │ (23%)            │ │
│  │ 1.004s Avg Time      │ 1.002s Avg Time       │ R 286.87 Cost    │ │
│  │ 98.2% Success        │ 97.5% Success         │ 1.003s Avg Time  │ │
│  │                      │                       │ 97.8% Success    │ │
│  │ [View Details]       │ [View Details]        │ [View Details]   │ │
│  └───────────────────────┴───────────────────────┴──────────────────┘ │
│                                                                          │
│  🏆 TOP USERS BY GROUP:                                                 │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │  TAB NAVIGATION:                                                  │ │
│  │  [👨‍🏫 Top Mentors] [🎓 Top Mentees] [⚙️ Top Admins]              │ │
│  │  ────────────────────────────────────────────────────────────     │ │
│  │                                                                   │ │
│  │  👨‍🏫 TOP 5 MENTORS (By AI Usage):                                │ │
│  │  ┌────┬──────────────────┬─────────┬──────────┬─────────────┐   │ │
│  │  │ #  │ Mentor Name      │Requests │ Cost     │ Avg Tokens  │   │ │
│  │  ├────┼──────────────────┼─────────┼──────────┼─────────────┤   │ │
│  │  │ 🥇 │ Dr. Tiro Matjiu  │   287   │ R 76.49  │ 1,004       │   │ │
│  │  │    │ tiro@discovery   │   ████  │          │             │   │ │
│  │  ├────┼──────────────────┼─────────┼──────────┼─────────────┤   │ │
│  │  │ 🥈 │ Prof. S. Nkosi   │   245   │ R 65.32  │ 1,002       │   │ │
│  │  │    │ sarah@discovery  │   ███   │          │             │   │ │
│  │  ├────┼──────────────────┼─────────┼──────────┼─────────────┤   │ │
│  │  │ 🥉 │ Sipho Khumalo    │   198   │ R 52.78  │ 1,001       │   │ │
│  │  │    │ sipho@discovery  │   ██    │          │             │   │ │
│  │  └────┴──────────────────┴─────────┴──────────┴─────────────┘   │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  📍 AI USAGE BY PAGE/FEATURE:                                          │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │  Page/Feature        │ Requests │ % of Total │ Avg Tokens       │ │
│  │  ────────────────────┼──────────┼────────────┼──────────────     │ │
│  │  💬 Messages Page    │  1,524   │   32.5%    │ 1,004 ████████   │ │
│  │  🎯 Goals Page       │  1,248   │   26.7%    │ 1,003 ██████     │ │
│  │  📅 Scheduler Page   │    847   │   18.1%    │ 1,002 ████       │ │
│  │  🏆 Credentials      │    524   │   11.2%    │ 1,001 ██         │ │
│  │  💡 Knowledge Lib    │    398   │    8.5%    │ 1,000 █          │ │
│  │  📊 CPD Tracker      │    141   │    3.0%    │   999 ░          │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  📈 USAGE TRENDS (7 CHARTS):                                           │
│  ┌──────────────────────┬──────────────────────┬──────────────────────┐│
│  │ [Chart 1]            │ [Chart 2]            │ [Chart 3]            ││
│  │ Group Comparison     │ Daily Usage Trend    │ Cost Over Time       ││
│  │ (Pie Chart)          │ (Line Chart)         │ (Area Chart)         ││
│  ├──────────────────────┼──────────────────────┼──────────────────────┤│
│  │ [Chart 4]            │ [Chart 5]            │ [Chart 6]            ││
│  │ Page Usage           │ Success Rate         │ Response Times       ││
│  │ (Bar Chart)          │ (Doughnut)           │ (Line Chart)         ││
│  ├──────────────────────┴──────────────────────┴──────────────────────┤│
│  │ [Chart 7] - Top Users by Group (Horizontal Bar Chart)              ││
│  └─────────────────────────────────────────────────────────────────────┘│
│                                                                          │
│  🔍 DETAILED REQUEST LOG:                                              │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │ Time       │ User         │ Feature  │ Model  │ Tokens │ Cost   │ │
│  │ ──────────┼──────────────┼──────────┼────────┼────────┼─────── │ │
│  │ 14:32:15  │ Tiro Matjiu  │ Messages │GPT-4o  │ 1,004  │ R 0.27 │ │
│  │ 14:28:03  │ Lerato T.    │ Goals    │GPT-4o  │ 1,003  │ R 0.27 │ │
│  │ 14:15:47  │ Linda M.     │ Scheduler│GPT-4o  │ 1,002  │ R 0.27 │ │
│  │ [Show 100 more rows...]                                          │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  💾 EXPORT OPTIONS:                                                     │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │  📥 Export Full Report to CSV                                     │ │
│  │  ✓ Filename: DiscoveryMELAOS-AI-Analytics-2024-12-06.csv         │ │
│  │  ✓ Includes: All request logs, group stats, top users, costs     │ │
│  │  ✓ Ready for: Excel, Google Sheets, Power BI, Tableau            │ │
│  │                                                                   │ │
│  │  [📥 Download CSV] [📊 Export Excel] [📧 Email Report]           │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

#### Key Insights Visible:
- **Group Analytics**: Mentors use 42%, Mentees 35%, Admin 23%
- **Top Users**: Ranked by AI requests with cost breakdown
- **Page Tracking**: Messages page is #1 (32.5% of all AI requests)
- **7 Interactive Charts**: All rendered with Chart.js
- **CSV Export**: One-click download of complete analytics

---

## 📊 B-BBEE REPORTS MANAGEMENT {#bbee-reports}

### **Screenshot 10: B-BBEE Compliance Dashboard**

**File:** `admin-bbee-report.html`

```
┌─────────────────────────────────────────────────────────────────────────┐
│  📈 B-BBEE REPORTS & COMPLIANCE TRACKING                                │
│                                              [📥 Export] [📧 Email]     │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ✅ COMPLIANCE STATUS (Current Quarter):                               │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │  ✓ Skills Development: 127% of target met                        │ │
│  │  ✓ Enterprise Development: 98% of target met                     │ │
│  │  ✓ Socio-Economic Development: 105% of target met                │ │
│  │  ⚠️ Management Control: 82% of target met (Needs improvement)    │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  📊 MENTORSHIP PROGRAM IMPACT:                                         │
│  ┌──────────────┬──────────────┬──────────────┬─────────────────────┐ │
│  │ 178 TOTAL    │ 45 MENTORS   │ 115 MENTEES  │ 847 SESSIONS        │ │
│  │ Participants │ Registered   │ Enrolled     │ Completed           │ │
│  │ 👥           │ 👨‍🏫         │ 🎓           │ ⏰                  │ │
│  └──────────────┴──────────────┴──────────────┴─────────────────────┘ │
│                                                                          │
│  🏆 SKILLS DEVELOPMENT TRACKING:                                       │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │  • 124 Professional Credentials Issued                            │ │
│  │  • 847 Mentorship Sessions (Avg. 4.8 sessions/mentee)            │ │
│  │  • 247 Knowledge Nuggets Created & Shared                         │ │
│  │  • 1,524 CPD Hours Logged (Avg. 13.2 hours/user)                 │ │
│  │  • 89% Skill Attainment Rate                                      │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  📍 DEMOGRAPHIC BREAKDOWN:                                             │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │  Race Classification:                                             │ │
│  │  • African: 78% (139 users)                                       │ │
│  │  • Coloured: 12% (21 users)                                       │ │
│  │  • Indian: 6% (11 users)                                          │ │
│  │  • White: 4% (7 users)                                            │ │
│  │                                                                   │ │
│  │  Gender Distribution:                                             │ │
│  │  • Female: 58% (103 users)                                        │ │
│  │  • Male: 41% (73 users)                                           │ │
│  │  • Non-binary: 1% (2 users)                                       │ │
│  │                                                                   │ │
│  │  Disability Status:                                               │ │
│  │  • Persons with Disabilities: 8% (14 users)                       │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  📝 MONTHLY REPORTS:                                                   │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │  Month        │ Participants │ Sessions │ Creds │ Status        │ │
│  │  ─────────────┼──────────────┼──────────┼───────┼─────────────  │ │
│  │  December '24 │     178      │    124   │   18  │ ✓ On Track   │ │
│  │  November '24 │     166      │    118   │   15  │ ✓ Submitted  │ │
│  │  October '24  │     154      │    107   │   12  │ ✓ Submitted  │ │
│  │  [View All Months]                                               │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  💾 EXPORT & COMPLIANCE REPORTS:                                       │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │  📥 Available Reports:                                            │ │
│  │  • [Download] WSP/ATR Report (PDF)                                │ │
│  │  • [Download] Skills Development Report (Excel)                   │ │
│  │  • [Download] Demographic Breakdown (CSV)                         │ │
│  │  • [Download] Monthly Activity Log (PDF)                          │ │
│  │  • [Download] B-BBEE Scorecard Summary (PDF)                      │ │
│  │  • [Generate] Custom Date Range Report                            │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  📧 AUTOMATED REPORTING:                                               │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │  ✓ Monthly reports auto-generated on 1st of each month           │ │
│  │  ✓ Quarterly submissions emailed to compliance@discovery.co.za   │ │
│  │  ✓ Annual WSP/ATR report prepared in March                        │ │
│  │  ✓ Real-time alerts for threshold breaches                        │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 📥 EXPORT & DOWNLOAD FEATURES {#exports}

### **Screenshot 11: Comprehensive Export Panel**

```
┌─────────────────────────────────────────────────────────────────────────┐
│  TAB: 📥 REPORTS & EXPORT                                               │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  📊 EXPORT FULL PLATFORM DATA                                          │
│  Generate comprehensive reports in multiple formats                     │
│                                                                          │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━             │
│                                                                          │
│  📄 AVAILABLE EXPORT FORMATS:                                          │
│  ┌────────────────────┬────────────────────┬────────────────────────┐ │
│  │   📊 CSV/EXCEL     │      📄 PDF        │    📝 WORD DOC         │ │
│  │  ──────────────────│  ──────────────────│  ───────────────────── │ │
│  │  ✓ User Lists      │  ✓ Executive       │  ✓ Detailed Reports    │ │
│  │  ✓ Activity Logs   │    Summaries       │  ✓ Custom Templates    │ │
│  │  ✓ Analytics Data  │  ✓ Compliance      │  ✓ Branded Headers     │ │
│  │  ✓ AI Usage Stats  │    Reports         │  ✓ Editable Format     │ │
│  │  ✓ Metrics         │  ✓ Charts &        │                        │ │
│  │  ✓ Easy to analyze │    Graphs          │  [Coming Soon]         │ │
│  │                    │  ✓ Print-Ready     │                        │ │
│  │                    │                    │                        │ │
│  │  [Download CSV]    │  [Download PDF]    │  [Download DOCX]       │ │
│  │  [Download XLSX]   │                    │                        │ │
│  └────────────────────┴────────────────────┴────────────────────────┘ │
│                                                                          │
│  🎯 QUICK EXPORT OPTIONS:                                              │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │                                                                   │ │
│  │  ┌───────────────────────────────────────────────────────────┐   │ │
│  │  │ 📥 USER DATABASE                                          │   │ │
│  │  │ Export all 178 users with details                         │   │ │
│  │  │ [CSV] [Excel] [PDF]                            [Export]   │   │ │
│  │  └───────────────────────────────────────────────────────────┘   │ │
│  │                                                                   │ │
│  │  ┌───────────────────────────────────────────────────────────┐   │ │
│  │  │ 📊 PLATFORM ANALYTICS                                     │   │ │
│  │  │ Complete usage stats & metrics                            │   │ │
│  │  │ [CSV] [Excel] [PDF]                            [Export]   │   │ │
│  │  └───────────────────────────────────────────────────────────┘   │ │
│  │                                                                   │ │
│  │  ┌───────────────────────────────────────────────────────────┐   │ │
│  │  │ 🤖 AI USAGE REPORT                                        │   │ │
│  │  │ Token usage, costs, top users, page analytics             │   │ │
│  │  │ [CSV] [Excel] [PDF]                            [Export]   │   │ │
│  │  └───────────────────────────────────────────────────────────┘   │ │
│  │                                                                   │ │
│  │  ┌───────────────────────────────────────────────────────────┐   │ │
│  │  │ 📈 B-BBEE COMPLIANCE                                      │   │ │
│  │  │ WSP/ATR, demographics, skills development                 │   │ │
│  │  │ [CSV] [Excel] [PDF]                            [Export]   │   │ │
│  │  └───────────────────────────────────────────────────────────┘   │ │
│  │                                                                   │ │
│  │  ┌───────────────────────────────────────────────────────────┐   │ │
│  │  │ 🏆 CREDENTIALS ISSUED                                     │   │ │
│  │  │ All 124 credentials with timestamps & recipients          │   │ │
│  │  │ [CSV] [Excel] [PDF]                            [Export]   │   │ │
│  │  └───────────────────────────────────────────────────────────┘   │ │
│  │                                                                   │ │
│  │  ┌───────────────────────────────────────────────────────────┐   │ │
│  │  │ 💬 MESSAGES & ACTIVITY                                    │   │ │
│  │  │ Communication logs, session notes, interactions           │   │ │
│  │  │ [CSV] [Excel] [PDF]                            [Export]   │   │ │
│  │  └───────────────────────────────────────────────────────────┘   │ │
│  │                                                                   │ │
│  │  ┌───────────────────────────────────────────────────────────┐   │ │
│  │  │ 💡 KNOWLEDGE LIBRARY                                      │   │ │
│  │  │ All 247 nuggets, views, ratings, authors                  │   │ │
│  │  │ [CSV] [Excel] [PDF]                            [Export]   │   │ │
│  │  └───────────────────────────────────────────────────────────┘   │ │
│  │                                                                   │ │
│  │  ┌───────────────────────────────────────────────────────────┐   │ │
│  │  │ 📝 BLOG POSTS & CONTENT                                   │   │ │
│  │  │ Published articles, drafts, analytics                     │   │ │
│  │  │ [CSV] [Excel] [PDF]                            [Export]   │   │ │
│  │  └───────────────────────────────────────────────────────────┘   │ │
│  │                                                                   │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  📅 CUSTOM REPORT GENERATOR:                                           │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │  Select Data Sources:                                             │ │
│  │  ☑ Users   ☑ Sessions   ☑ AI Usage   ☐ Goals   ☐ Credentials    │ │
│  │                                                                   │ │
│  │  Date Range:                                                      │ │
│  │  From: [2024-11-01] To: [2024-12-06]    [Last 30 Days ▼]        │ │
│  │                                                                   │ │
│  │  Format:                                                          │ │
│  │  ○ CSV   ○ Excel (.xlsx)   ○ PDF                                │ │
│  │                                                                   │ │
│  │  Include Charts:                                                  │ │
│  │  ☑ Yes   ☐ No                                                    │ │
│  │                                                                   │ │
│  │                                        [Generate Custom Report]   │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  📧 SCHEDULED REPORTS:                                                 │
│  ┌──────────────────────────────────────────────────────────────────┐ │
│  │  ✓ Weekly Summary (Every Monday 9am)                             │ │
│  │  ✓ Monthly Executive Report (1st of each month)                  │ │
│  │  ✓ Quarterly B-BBEE Report (Jan, Apr, Jul, Oct)                  │ │
│  │  ✓ Annual Compliance Package (March)                             │ │
│  │                                                                   │ │
│  │  Recipients: admin@discovery.co.za, compliance@discovery.co.za   │ │
│  │                                                    [Edit Schedule] │ │
│  └──────────────────────────────────────────────────────────────────┘ │
│                                                                          │
│  💡 EXPORT TIPS:                                                       │
│  • CSV: Best for Excel/Google Sheets analysis                          │
│  • Excel: Pre-formatted with pivot tables & charts                     │
│  • PDF: Executive summaries, compliance submissions                    │
│  • All exports include timestamp & admin signature                     │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 🎨 VISUAL DESIGN SYSTEM {#design}

### **Color Palette Used Throughout Admin Interfaces:**

```
PRIMARY COLORS:
┌────────────────┬────────────────┬────────────────┐
│ Teal           │ Navy           │ Pink           │
│ #00B5AD        │ #002B5B        │ #E91E63        │
│ (Discovery)    │ (Headers)      │ (Accents)      │
└────────────────┴────────────────┴────────────────┘

STATUS COLORS:
┌────────────────┬────────────────┬────────────────┐
│ Green (Success)│ Yellow (Warning│ Red (Error)    │
│ #10B981        │ #F59E0B        │ #EF4444        │
│ ✓ Approved     │ ⏳ Pending     │ ✗ Rejected     │
└────────────────┴────────────────┴────────────────┘

BACKGROUND GRADIENTS:
• Alert Banner: #FEF3C7 → #FDE68A (Yellow)
• Info Banner: #DBEAFE → #BFDBFE (Blue)
• Success: #D1FAE5 → #A7F3D0 (Green)
```

---

## 📱 RESPONSIVE DESIGN NOTES {#responsive}

All admin screens are **fully responsive** and optimized for:

- **Desktop** (1920x1080+): Full sidebar, all features visible
- **Laptop** (1366x768): Collapsible sidebar, optimized tables
- **Tablet** (768x1024): Stacked cards, scrollable tables
- **Mobile** (375x667): Bottom nav, simplified views

---

## ⚙️ TECHNICAL IMPLEMENTATION {#technical}

### **Files Referenced:**

1. **`admin-control-center.html`** (47.2 KB)
   - Main admin dashboard
   - All approval workflows
   - User management interface

2. **`js/admin-control-center.js`** (29.8 KB)
   - Tab switching logic
   - CRUD operations
   - Export functionality

3. **`ai-token-management-v3.html`** (34.6 KB)
   - AI analytics dashboard
   - Group-based tracking
   - CSV export feature

4. **`js/ai-analytics.js`**
   - Chart.js rendering (7 charts)
   - Real-time data fetching
   - Export to CSV logic

5. **`admin-bbee-report.html`** (16.7 KB)
   - B-BBEE compliance tracking
   - Demographic breakdowns
   - Automated reporting

### **Key Technologies:**

- **Chart.js 4.x**: All charts and data visualizations
- **CSS Grid & Flexbox**: Responsive layouts
- **RESTful API**: `tables/{table}` endpoints for all data
- **CSV Export**: Client-side generation with proper formatting
- **Discovery Branding**: Teal (#00B5AD) + Navy (#002B5B)

---

## 🎯 ADMIN CAPABILITIES SUMMARY {#summary}

### **What Admins Can Do:**

✅ **Approve or Reject:**
- Mentor applications (5 pending)
- Mentee enrollments (auto-approved)
- Knowledge nuggets (3 pending)
- Blog posts (2 pending)
- Credentials (2 pending)

✅ **Manage Users:**
- View all 178 users
- Edit user profiles
- Change roles (Mentor/Mentee/Admin)
- Block/Suspend accounts
- Track engagement scores
- Monitor AI usage per user

✅ **Content Management:**
- Approve/reject all content submissions
- Edit published content
- Unpublish content
- Track views & engagement
- Manage tags & categories

✅ **Analytics & Insights:**
- Real-time platform metrics
- User engagement tracking
- AI usage analytics by group
- Top users identification
- Feature usage breakdown
- Peak usage times

✅ **Export & Reports:**
- **CSV**: User lists, activity logs, AI analytics
- **Excel**: Pre-formatted reports with charts (coming soon)
- **PDF**: Executive summaries, compliance reports (coming soon)
- **Word**: Detailed reports with branding (coming soon)

✅ **B-BBEE Compliance:**
- Track skills development
- Monitor demographic data
- Generate WSP/ATR reports
- Export compliance data
- Automated quarterly submissions

---

## 📞 SUPPORT & DOCUMENTATION {#support}

### **Additional Documentation:**

- `ADMIN-COMPLETE-GUIDE.md` (82 KB): Full admin guide
- `ADMIN-CONTROL-CENTER-COMPLETE.md` (18 KB): Technical specs
- `AI-ANALYTICS-COMPLETE.md` (13 KB): AI analytics guide
- `ADMIN-QUICK-START.md` (9 KB): Getting started guide

### **Need Help?**

Contact: admin@discoverymelaos.co.za  
Support Hours: Mon-Fri, 8am-5pm SAST

---

**END OF VISUAL DOCUMENTATION**

---

*Last Updated: December 6, 2025*  
*Version: 2.0*  
*© 2025 DiscoveryMELAOS - All Rights Reserved*

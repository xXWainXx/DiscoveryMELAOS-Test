# DiscoveryMELAOS - Comprehensive Technical Documentation

## 📋 **Document Information**

**Project:** DiscoveryMELAOS - The World's Most Intelligent Mentorship Platform  
**Version:** 1.0.0 (MVP Complete)  
**Last Updated:** December 5, 2025  
**Status:** Production-Ready Frontend | Backend Integration Pending  
**Author:** ZuZa Ventures Development Team  

---

## 📑 **Table of Contents**

1. [System Architecture](#1-system-architecture)
2. [Database Schema](#2-database-schema)
3. [RESTful API Specification](#3-restful-api-specification)
4. [Frontend Architecture](#4-frontend-architecture)
5. [Authentication & Authorization](#5-authentication--authorization)
6. [Data Models](#6-data-models)
7. [File Structure](#7-file-structure)
8. [Integration Points](#8-integration-points)
9. [Security Implementation](#9-security-implementation)
10. [Deployment Guide](#10-deployment-guide)
11. [Testing Strategy](#11-testing-strategy)
12. [Performance Optimization](#12-performance-optimization)
13. [Monitoring & Logging](#13-monitoring--logging)
14. [Troubleshooting Guide](#14-troubleshooting-guide)
15. [Future Enhancements](#15-future-enhancements)

---

## 1. **SYSTEM ARCHITECTURE**

### 1.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT LAYER                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Browser    │  │    Mobile    │  │   Desktop    │      │
│  │   (HTML/JS)  │  │  (Planned)   │  │  (Planned)   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                  PRESENTATION LAYER                          │
│  ┌────────────────────────────────────────────────────┐     │
│  │  25 HTML Pages + 11 JavaScript Files + 6 CSS      │     │
│  │  - Mentor Dashboard    - Messages                  │     │
│  │  - Mentee Dashboard    - Scheduler                 │     │
│  │  - Admin Dashboard     - Goals                     │     │
│  │  - Credentials         - Sessions                  │     │
│  │  - Knowledge Library   - Profile/Settings          │     │
│  └────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    API GATEWAY                               │
│  ┌────────────────────────────────────────────────────┐     │
│  │  RESTful API Endpoints                             │     │
│  │  - GET /tables/{table}?page=1&limit=100           │     │
│  │  - POST /tables/{table}                            │     │
│  │  - PATCH /tables/{table}/{id}                      │     │
│  │  - DELETE /tables/{table}/{id}                     │     │
│  └────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                  BUSINESS LOGIC LAYER                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  User Mgmt   │  │ Mentorship   │  │ Credentials  │      │
│  │  Service     │  │  Service     │  │   Service    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Goals       │  │  Sessions    │  │  Knowledge   │      │
│  │  Service     │  │  Service     │  │   Service    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    DATA ACCESS LAYER                         │
│  ┌────────────────────────────────────────────────────┐     │
│  │  ORM / Data Mapper                                 │     │
│  │  - SQL Query Builder                               │     │
│  │  - Transaction Management                          │     │
│  │  - Connection Pooling                              │     │
│  └────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   DATABASE LAYER                             │
│  ┌────────────────┐  ┌────────────────┐                     │
│  │  PostgreSQL    │  │     Redis      │                     │
│  │  (Primary DB)  │  │  (Cache/Queue) │                     │
│  └────────────────┘  └────────────────┘                     │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│               EXTERNAL SERVICES LAYER                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Blockchain  │  │   AI/ML      │  │   Email      │      │
│  │  (Ethereum)  │  │  (OpenAI)    │  │  (SendGrid)  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Calendar    │  │   Storage    │  │   SMS        │      │
│  │(Google/MS365)│  │    (S3)      │  │  (Twilio)    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

### 1.2 Technology Stack

#### **Current (MVP - Frontend Only):**
- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Design:** Responsive, Mobile-First
- **API Integration:** Fetch API, RESTful calls
- **State Management:** LocalStorage + Session State
- **Data Tables:** 8 tables with RESTful API endpoints

#### **Planned (Sprint 5 - Backend):**
- **Backend Framework:** Node.js (NestJS) OR Python (FastAPI)
- **Database:** PostgreSQL 14+
- **Cache:** Redis 6+
- **Real-Time:** WebSocket (Socket.io)
- **Authentication:** JWT (JSON Web Tokens)
- **API Documentation:** Swagger/OpenAPI 3.0

#### **Planned (Sprint 5 - AI/ML):**
- **Voice Transcription:** OpenAI Whisper
- **Content Enhancement:** GPT-4 API
- **Matching Algorithm:** scikit-learn
- **Predictive Analytics:** TensorFlow

#### **Planned (Sprint 5 - Blockchain):**
- **Smart Contracts:** Solidity (Ethereum)
- **Network:** Ethereum Mainnet / Polygon
- **Storage:** IPFS (InterPlanetary File System)
- **Verification:** Etherscan API
- **QR Generation:** qrcode.js

---

## 2. **DATABASE SCHEMA**

### 2.1 Schema Overview

**Total Tables:** 8  
**Total Fields:** 139  
**Relationships:** Normalized (3NF)  
**Indexing Strategy:** Primary keys + foreign keys + common query fields

### 2.2 Entity Relationship Diagram

```
┌─────────────────┐
│     users       │
│  (21 fields)    │
│  - id (PK)      │
│  - email        │
│  - role         │
│  - credentials  │
└────────┬────────┘
         │
         ├─────────────────────────────────────┐
         │                                     │
         ▼                                     ▼
┌──────────────────────┐            ┌─────────────────┐
│ mentorship_          │            │   messages      │
│   relationships      │            │  (11 fields)    │
│   (13 fields)        │            │  - id (PK)      │
│  - id (PK)           │            │  - sender_id(FK)│
│  - mentor_id (FK)    │            │  - recipient_id │
│  - mentee_id (FK)    │            │  - message_text │
│  - sessions_count    │            └─────────────────┘
└────────┬─────────────┘
         │
         ├──────────────┬──────────────┬──────────────┐
         ▼              ▼              ▼              ▼
┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│  sessions   │  │   goals     │  │credentials  │  │   cpd_      │
│ (20 fields) │  │ (22 fields) │  │ (20 fields) │  │ activities  │
│  - id (PK)  │  │  - id (PK)  │  │  - id (PK)  │  │ (12 fields) │
│  - rel_id   │  │  - rel_id   │  │  - issuer   │  │  - id (PK)  │
│  - notes    │  │  - SMART    │  │  - blockchain│  │  - user_id  │
└─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘

┌──────────────────────┐
│  knowledge_nuggets   │
│    (21 fields)       │
│  - id (PK)           │
│  - author_id (FK)    │
│  - content           │
│  - ai_enhanced       │
└──────────────────────┘
```

### 2.3 Detailed Table Schemas

#### **2.3.1 users**
```sql
CREATE TABLE users (
    id VARCHAR(36) PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role ENUM('mentor', 'mentee', 'admin') NOT NULL,
    avatar_initials VARCHAR(2),
    job_title VARCHAR(150),
    organization VARCHAR(150),
    department VARCHAR(100),
    bio TEXT,
    phone VARCHAR(20),
    linkedin_url VARCHAR(255),
    timezone VARCHAR(50) DEFAULT 'Africa/Johannesburg',
    credibility_score INTEGER DEFAULT 0,
    credentials_earned INTEGER DEFAULT 0,
    cpd_hours DECIMAL(6,2) DEFAULT 0.00,
    cohort VARCHAR(50),
    status ENUM('active', 'inactive', 'pending') DEFAULT 'active',
    last_login TIMESTAMP,
    profile_image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted BOOLEAN DEFAULT FALSE,
    
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
);
```

#### **2.3.2 mentorship_relationships**
```sql
CREATE TABLE mentorship_relationships (
    id VARCHAR(36) PRIMARY KEY,
    mentor_id VARCHAR(36) NOT NULL,
    mentee_id VARCHAR(36) NOT NULL,
    status ENUM('active', 'completed', 'paused', 'pending') DEFAULT 'active',
    match_date TIMESTAMP NOT NULL,
    completion_date TIMESTAMP,
    mentorship_model ENUM('1-on-1', 'group', 'peer', 'reverse', 'speed') DEFAULT '1-on-1',
    engagement_score INTEGER DEFAULT 0,
    sessions_completed INTEGER DEFAULT 0,
    sessions_total INTEGER DEFAULT 12,
    goals_completed INTEGER DEFAULT 0,
    goals_total INTEGER DEFAULT 0,
    last_contact TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted BOOLEAN DEFAULT FALSE,
    
    FOREIGN KEY (mentor_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (mentee_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_mentor (mentor_id),
    INDEX idx_mentee (mentee_id),
    INDEX idx_status (status),
    UNIQUE KEY unique_pair (mentor_id, mentee_id)
);
```

#### **2.3.3 messages**
```sql
CREATE TABLE messages (
    id VARCHAR(36) PRIMARY KEY,
    conversation_id VARCHAR(36) NOT NULL,
    sender_id VARCHAR(36) NOT NULL,
    recipient_id VARCHAR(36) NOT NULL,
    message_text TEXT NOT NULL,
    message_type ENUM('text', 'file', 'image', 'voice_note') DEFAULT 'text',
    attachment_url VARCHAR(255),
    is_read BOOLEAN DEFAULT FALSE,
    read_at TIMESTAMP,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_ai_suggested BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted BOOLEAN DEFAULT FALSE,
    
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (recipient_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_conversation (conversation_id),
    INDEX idx_sender (sender_id),
    INDEX idx_recipient (recipient_id),
    INDEX idx_sent_at (sent_at),
    INDEX idx_is_read (is_read)
);
```

#### **2.3.4 sessions**
```sql
CREATE TABLE sessions (
    id VARCHAR(36) PRIMARY KEY,
    relationship_id VARCHAR(36) NOT NULL,
    mentor_id VARCHAR(36) NOT NULL,
    mentee_id VARCHAR(36) NOT NULL,
    session_date TIMESTAMP NOT NULL,
    duration_minutes INTEGER NOT NULL,
    session_type ENUM('video', 'in-person', 'phone', 'chat') DEFAULT 'video',
    status ENUM('scheduled', 'completed', 'cancelled', 'no-show') DEFAULT 'scheduled',
    meeting_platform ENUM('zoom', 'teams', 'meet', 'in-person'),
    meeting_url VARCHAR(255),
    agenda TEXT,
    notes TEXT,
    mentor_reflection TEXT,
    mentee_reflection TEXT,
    topics_discussed JSON,
    action_items TEXT,
    goals_addressed JSON,
    cpd_hours DECIMAL(4,2) DEFAULT 0.00,
    rating_mentor INTEGER CHECK (rating_mentor >= 1 AND rating_mentor <= 5),
    rating_mentee INTEGER CHECK (rating_mentee >= 1 AND rating_mentee <= 5),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted BOOLEAN DEFAULT FALSE,
    
    FOREIGN KEY (relationship_id) REFERENCES mentorship_relationships(id) ON DELETE CASCADE,
    FOREIGN KEY (mentor_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (mentee_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_relationship (relationship_id),
    INDEX idx_mentor (mentor_id),
    INDEX idx_mentee (mentee_id),
    INDEX idx_session_date (session_date),
    INDEX idx_status (status)
);
```

#### **2.3.5 goals**
```sql
CREATE TABLE goals (
    id VARCHAR(36) PRIMARY KEY,
    relationship_id VARCHAR(36) NOT NULL,
    mentee_id VARCHAR(36) NOT NULL,
    mentor_id VARCHAR(36) NOT NULL,
    goal_title VARCHAR(255) NOT NULL,
    goal_description TEXT,
    category ENUM('career', 'skills', 'leadership', 'personal', 'technical', 'business') NOT NULL,
    is_smart BOOLEAN DEFAULT FALSE,
    specific TEXT,
    measurable TEXT,
    achievable TEXT,
    relevant TEXT,
    time_bound TIMESTAMP,
    status ENUM('not-started', 'in-progress', 'at-risk', 'completed', 'abandoned') DEFAULT 'not-started',
    progress_percentage INTEGER DEFAULT 0 CHECK (progress_percentage >= 0 AND progress_percentage <= 100),
    priority ENUM('high', 'medium', 'low') DEFAULT 'medium',
    milestones JSON,
    evidence_url VARCHAR(255),
    ai_suggestions TEXT,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_date TIMESTAMP,
    credential_issued BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted BOOLEAN DEFAULT FALSE,
    
    FOREIGN KEY (relationship_id) REFERENCES mentorship_relationships(id) ON DELETE CASCADE,
    FOREIGN KEY (mentee_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (mentor_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_relationship (relationship_id),
    INDEX idx_mentee (mentee_id),
    INDEX idx_mentor (mentor_id),
    INDEX idx_status (status),
    INDEX idx_category (category),
    INDEX idx_time_bound (time_bound)
);
```

#### **2.3.6 credentials**
```sql
CREATE TABLE credentials (
    id VARCHAR(36) PRIMARY KEY,
    credential_code VARCHAR(50) UNIQUE NOT NULL,
    recipient_id VARCHAR(36) NOT NULL,
    issuer_id VARCHAR(36) NOT NULL,
    skill_name VARCHAR(150) NOT NULL,
    proficiency_level ENUM('foundation', 'intermediate', 'advanced', 'expert') NOT NULL,
    category ENUM('technical', 'leadership', 'communication', 'business', 'personal') NOT NULL,
    evidence TEXT NOT NULL,
    context TEXT,
    impact TEXT,
    blockchain_hash VARCHAR(66) UNIQUE,
    verification_url VARCHAR(255),
    qr_code_url VARCHAR(255),
    cpd_hours DECIMAL(4,2) DEFAULT 0.00,
    issue_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expiry_date TIMESTAMP,
    status ENUM('active', 'expired', 'revoked') DEFAULT 'active',
    linkedin_shared BOOLEAN DEFAULT FALSE,
    endorsements INTEGER DEFAULT 0,
    related_goal_id VARCHAR(36),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted BOOLEAN DEFAULT FALSE,
    
    FOREIGN KEY (recipient_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (issuer_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (related_goal_id) REFERENCES goals(id) ON DELETE SET NULL,
    INDEX idx_recipient (recipient_id),
    INDEX idx_issuer (issuer_id),
    INDEX idx_skill (skill_name),
    INDEX idx_status (status),
    INDEX idx_issue_date (issue_date),
    INDEX idx_blockchain (blockchain_hash)
);
```

#### **2.3.7 knowledge_nuggets**
```sql
CREATE TABLE knowledge_nuggets (
    id VARCHAR(36) PRIMARY KEY,
    author_id VARCHAR(36) NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    content_type ENUM('text', 'audio', 'video') DEFAULT 'text',
    audio_url VARCHAR(255),
    video_url VARCHAR(255),
    thumbnail_url VARCHAR(255),
    duration_seconds INTEGER,
    transcript TEXT,
    category ENUM('leadership', 'skills', 'mindset', 'career', 'business', 'wellness') NOT NULL,
    tags JSON,
    views INTEGER DEFAULT 0,
    likes INTEGER DEFAULT 0,
    bookmarks INTEGER DEFAULT 0,
    shares INTEGER DEFAULT 0,
    rating DECIMAL(3,2) DEFAULT 0.00 CHECK (rating >= 0 AND rating <= 5),
    ai_summary TEXT,
    ai_enhanced BOOLEAN DEFAULT FALSE,
    visibility ENUM('public', 'cohort', 'private') DEFAULT 'public',
    status ENUM('draft', 'published', 'archived') DEFAULT 'draft',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted BOOLEAN DEFAULT FALSE,
    
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_author (author_id),
    INDEX idx_category (category),
    INDEX idx_status (status),
    INDEX idx_visibility (visibility),
    INDEX idx_views (views),
    FULLTEXT INDEX idx_content (title, content)
);
```

#### **2.3.8 cpd_activities**
```sql
CREATE TABLE cpd_activities (
    id VARCHAR(36) PRIMARY KEY,
    user_id VARCHAR(36) NOT NULL,
    activity_type ENUM('mentoring', 'training', 'conference', 'reading', 'project', 'credential') NOT NULL,
    activity_title VARCHAR(255) NOT NULL,
    activity_description TEXT,
    category ENUM('technical', 'leadership', 'ethics', 'business', 'research') NOT NULL,
    hours DECIMAL(4,2) NOT NULL,
    activity_date TIMESTAMP NOT NULL,
    evidence_url VARCHAR(255),
    verification_status ENUM('pending', 'verified', 'rejected') DEFAULT 'pending',
    related_session_id VARCHAR(36),
    related_credential_id VARCHAR(36),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    deleted BOOLEAN DEFAULT FALSE,
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (related_session_id) REFERENCES sessions(id) ON DELETE SET NULL,
    FOREIGN KEY (related_credential_id) REFERENCES credentials(id) ON DELETE SET NULL,
    INDEX idx_user (user_id),
    INDEX idx_activity_type (activity_type),
    INDEX idx_category (category),
    INDEX idx_activity_date (activity_date)
);
```

### 2.4 System Fields

All tables include these system-managed fields:
- `created_at` - Timestamp of record creation
- `updated_at` - Timestamp of last modification
- `deleted` - Soft delete flag (boolean)

Tables also include:
- `gs_project_id` - Project identifier (added by platform)
- `gs_table_name` - Table name (added by platform)

---

## 3. **RESTful API SPECIFICATION**

### 3.1 Base URL
```
Production: https://discoverymelaos.com/api/v1
Development: http://localhost:3000/api/v1
```

### 3.2 Authentication
```http
Authorization: Bearer {JWT_TOKEN}
Content-Type: application/json
```

### 3.3 API Endpoints

#### **3.3.1 Users**

**List Users**
```http
GET /tables/users?page=1&limit=100&sort=-created_at&search=john

Response 200:
{
  "data": [
    {
      "id": "mentor-001",
      "email": "john@discovery.co.za",
      "first_name": "John",
      "last_name": "Mentor",
      "role": "mentor",
      "credibility_score": 847,
      "credentials_earned": 24,
      "cpd_hours": 38.5,
      ...
    }
  ],
  "total": 150,
  "page": 1,
  "limit": 100,
  "table": "users"
}
```

**Get Single User**
```http
GET /tables/users/{user_id}

Response 200:
{
  "id": "mentor-001",
  "email": "john@discovery.co.za",
  "first_name": "John",
  "last_name": "Mentor",
  "role": "mentor",
  ...
}
```

**Create User**
```http
POST /tables/users

Request Body:
{
  "email": "new@discovery.co.za",
  "password": "SecurePass123!",
  "first_name": "New",
  "last_name": "User",
  "role": "mentee",
  "organization": "Discovery Bank"
}

Response 201:
{
  "id": "user-new-001",
  "email": "new@discovery.co.za",
  "first_name": "New",
  ...
}
```

**Update User (Partial)**
```http
PATCH /tables/users/{user_id}

Request Body:
{
  "phone": "+27 82 999 8888",
  "bio": "Updated biography text"
}

Response 200:
{
  "id": "mentor-001",
  "phone": "+27 82 999 8888",
  "bio": "Updated biography text",
  ...
}
```

**Delete User (Soft Delete)**
```http
DELETE /tables/users/{user_id}

Response 204: No Content
```

#### **3.3.2 Messages**

**List Messages**
```http
GET /tables/messages?limit=50&sort=-sent_at

Response 200:
{
  "data": [
    {
      "id": "msg-001",
      "conversation_id": "conv-001",
      "sender_id": "mentee-001",
      "recipient_id": "mentor-001",
      "message_text": "Thank you for the session!",
      "is_read": false,
      "sent_at": "2025-12-05T10:30:00Z",
      ...
    }
  ],
  "total": 45,
  "page": 1,
  "limit": 50
}
```

**Create Message**
```http
POST /tables/messages

Request Body:
{
  "conversation_id": "conv-001",
  "sender_id": "mentor-001",
  "recipient_id": "mentee-001",
  "message_text": "You're welcome! Keep up the great work.",
  "message_type": "text"
}

Response 201:
{
  "id": "msg-new-001",
  "conversation_id": "conv-001",
  ...
}
```

**Mark as Read**
```http
PATCH /tables/messages/{message_id}

Request Body:
{
  "is_read": true,
  "read_at": "2025-12-05T11:00:00Z"
}

Response 200:
{
  "id": "msg-001",
  "is_read": true,
  "read_at": "2025-12-05T11:00:00Z",
  ...
}
```

#### **3.3.3 Sessions**

**Schedule Session**
```http
POST /tables/sessions

Request Body:
{
  "relationship_id": "rel-001",
  "mentor_id": "mentor-001",
  "mentee_id": "mentee-001",
  "session_date": "2025-12-10T14:00:00Z",
  "duration_minutes": 60,
  "session_type": "video",
  "meeting_platform": "zoom",
  "meeting_url": "https://zoom.us/j/123456789",
  "agenda": "Career planning and Q2 objectives"
}

Response 201:
{
  "id": "session-new-001",
  "status": "scheduled",
  ...
}
```

**Log Session**
```http
PATCH /tables/sessions/{session_id}

Request Body:
{
  "status": "completed",
  "notes": "Great session discussing career goals...",
  "mentor_reflection": "Mentee showed excellent progress...",
  "action_items": "1. Update resume\n2. Apply for promotion",
  "rating_mentee": 5,
  "cpd_hours": 1.0
}

Response 200:
{
  "id": "session-001",
  "status": "completed",
  ...
}
```

#### **3.3.4 Goals**

**Create Goal**
```http
POST /tables/goals

Request Body:
{
  "relationship_id": "rel-001",
  "mentee_id": "mentee-001",
  "mentor_id": "mentor-001",
  "goal_title": "Master Python Programming",
  "category": "technical",
  "is_smart": true,
  "specific": "Complete Python certification and build 3 projects",
  "measurable": "Certification achieved + 3 projects on GitHub",
  "achievable": "Have coding background and 10 hours/week available",
  "relevant": "Essential for data science career transition",
  "time_bound": "2026-03-31T00:00:00Z",
  "priority": "high"
}

Response 201:
{
  "id": "goal-new-001",
  "status": "not-started",
  "progress_percentage": 0,
  ...
}
```

**Update Progress**
```http
PATCH /tables/goals/{goal_id}

Request Body:
{
  "progress_percentage": 50,
  "status": "in-progress"
}

Response 200:
{
  "id": "goal-001",
  "progress_percentage": 50,
  "status": "in-progress",
  ...
}
```

#### **3.3.5 Credentials**

**Issue Credential**
```http
POST /tables/credentials

Request Body:
{
  "recipient_id": "mentee-001",
  "issuer_id": "mentor-001",
  "skill_name": "Public Speaking",
  "proficiency_level": "advanced",
  "category": "communication",
  "evidence": "Delivered outstanding presentation to board...",
  "context": "Board-level presentation on digital transformation",
  "impact": "Board approved R50M budget based on presentation",
  "cpd_hours": 4.0,
  "related_goal_id": "goal-001"
}

Response 201:
{
  "id": "cred-new-001",
  "credential_code": "DISC-PS-ADV-2026-001",
  "blockchain_hash": "0x8f4a2b9c3d5e6f7a...",
  "verification_url": "https://discoverymelaos.com/verify/...",
  "status": "active",
  ...
}
```

### 3.4 Query Parameters

**Pagination:**
- `page` - Page number (default: 1)
- `limit` - Records per page (default: 100, max: 1000)

**Sorting:**
- `sort` - Field name with optional `-` prefix for descending
- Example: `sort=-created_at` or `sort=first_name`

**Filtering:**
- `search` - Full-text search across specified fields
- `field_name=value` - Exact match filtering
- Example: `status=active&role=mentor`

**Field Selection:**
- `fields` - Comma-separated list of fields to return
- Example: `fields=id,first_name,last_name,email`

### 3.5 Response Codes

- `200 OK` - Successful GET/PATCH/PUT request
- `201 Created` - Successful POST request
- `204 No Content` - Successful DELETE request
- `400 Bad Request` - Invalid request data
- `401 Unauthorized` - Missing or invalid authentication
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Resource not found
- `409 Conflict` - Duplicate resource
- `422 Unprocessable Entity` - Validation failed
- `500 Internal Server Error` - Server error

### 3.6 Error Response Format

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": [
      {
        "field": "email",
        "message": "Email already exists"
      }
    ],
    "timestamp": "2025-12-05T12:00:00Z",
    "path": "/api/v1/tables/users"
  }
}
```

---

## 4. **FRONTEND ARCHITECTURE**

### 4.1 Page Structure

**Total Pages:** 25 HTML files
**JavaScript Files:** 11 files
**CSS Files:** 6 files

### 4.2 Page Categories

**Core Pages (5):**
- `index.html` - Marketing homepage
- `login.html` - Authentication
- `mentor-dashboard.html` - Mentor dashboard
- `mentee-dashboard.html` - Mentee dashboard
- `admin-dashboard.html` - Admin dashboard

**Mentorship Features (6):**
- `messages.html` - Real-time messaging
- `scheduler.html` - Session scheduling
- `goals.html` - SMART goal tracking
- `sessions.html` - Session logging
- `profile.html` - User profile
- `settings.html` - Account settings

**Revolutionary Features (7):**
- `knowledge-library.html` - Knowledge nuggets library
- `create-nugget.html` - Nugget creation wizard
- `credentials.html` - Credential issuance
- `my-credentials.html` - Credential portfolio
- `verify.html` - Public verification
- `cpd-tracker.html` - CPD tracking
- `admin-bbee-report.html` - B-BBEE compliance

### 4.3 JavaScript Architecture

**Core Scripts:**
```javascript
// dashboard.js - Dashboard interactions & demo data
const demoData = {
    currentUser: { ... },
    mentees: [ ... ],
    sessions: [ ... ],
    credentials: [ ... ]
};

// messages.js - Real-time messaging
async function loadData() {
    const response = await fetch('tables/messages?limit=100');
    const data = await response.json();
    renderMessages(data);
}

// scheduler.js - Calendar & scheduling
function renderCalendar() {
    // Calendar rendering logic
}

// goals.js - SMART goal tracking
async function createGoal(goalData) {
    const response = await fetch('tables/goals', {
        method: 'POST',
        body: JSON.stringify(goalData)
    });
}

// sessions.js - Session logging
async function logSession(sessionData) {
    // Session logging logic
}

// profile.js - Profile management
async function updateProfile(updates) {
    await fetch(`tables/users/${userId}`, {
        method: 'PATCH',
        body: JSON.stringify(updates)
    });
}

// settings.js - Settings management
function saveSetting(key, value) {
    // Settings persistence logic
}
```

**Sprint 4 Scripts:**
```javascript
// ai-twin.js - AI Digital Twin assistant
function toggleAITwin() {
    const chat = document.getElementById('aiChat');
    chat.style.display = chat.style.display === 'none' ? 'block' : 'none';
}

// credentials.js - Credentialing logic
async function issueCredential(credData) {
    // Blockchain integration
    const hash = await recordOnBlockchain(credData);
    // Save to database
    await fetch('tables/credentials', { ... });
}

// knowledge-nuggets.js - Nugget creation
async function createNugget(nuggetData) {
    // AI enhancement
    const enhanced = await enhanceWithAI(nuggetData);
    // Save nugget
}
```

### 4.4 CSS Architecture

**Design System:**
```css
/* design-system.css - Foundation */
:root {
    --color-primary: #00B5AD;
    --color-secondary: #002B5B;
    --color-accent: #E91E63;
    --spacing-xs: 4px;
    --spacing-sm: 8px;
    --spacing-md: 16px;
    --spacing-lg: 24px;
    --spacing-xl: 32px;
}

/* dashboard.css - Layout & components */
.dashboard-layout {
    display: flex;
    min-height: 100vh;
}

.sidebar {
    width: 280px;
    background: var(--color-secondary);
}

/* messages.css - Messaging interface */
.messages-container {
    display: grid;
    grid-template-columns: 350px 1fr;
}

/* credentials.css - Sprint 4 features */
.credential-card {
    background: white;
    padding: 24px;
    border-radius: 12px;
}
```

### 4.5 State Management

**LocalStorage:**
```javascript
// Store user session
localStorage.setItem('currentUser', JSON.stringify(user));

// Store preferences
localStorage.setItem('theme', 'light');
localStorage.setItem('language', 'en');
```

**Session State:**
```javascript
// Temporary data during session
sessionStorage.setItem('conversationId', 'conv-001');
sessionStorage.setItem('activeGoalId', 'goal-123');
```

---

## 5. **AUTHENTICATION & AUTHORIZATION**

### 5.1 Authentication Flow

```
┌────────────┐
│   Client   │
└─────┬──────┘
      │ 1. POST /auth/login
      │    { email, password }
      ▼
┌─────────────────┐
│  Auth Service   │
│  - Validate     │
│  - Generate JWT │
└─────┬───────────┘
      │ 2. Response
      │    { token, user }
      ▼
┌────────────┐
│   Client   │
│  Store JWT │
└─────┬──────┘
      │ 3. All API Calls
      │    Authorization: Bearer {token}
      ▼
┌─────────────────┐
│  API Gateway    │
│  - Verify JWT   │
│  - Extract User │
└─────┬───────────┘
      │ 4. Authorized Request
      ▼
┌─────────────────┐
│  API Endpoint   │
└─────────────────┘
```

### 5.2 JWT Token Structure

```json
{
  "header": {
    "alg": "HS256",
    "typ": "JWT"
  },
  "payload": {
    "user_id": "mentor-001",
    "email": "john@discovery.co.za",
    "role": "mentor",
    "organization": "Discovery Bank",
    "iat": 1733400000,
    "exp": 1733486400
  },
  "signature": "..."
}
```

### 5.3 Role-Based Access Control (RBAC)

**Roles:**
- `admin` - Full system access
- `mentor` - Mentor-specific features
- `mentee` - Mentee-specific features

**Permissions Matrix:**

| Feature | Admin | Mentor | Mentee |
|---------|-------|--------|--------|
| View own profile | ✅ | ✅ | ✅ |
| Edit own profile | ✅ | ✅ | ✅ |
| View all users | ✅ | ❌ | ❌ |
| Manage users | ✅ | ❌ | ❌ |
| Send messages | ✅ | ✅ | ✅ |
| Schedule sessions | ✅ | ✅ | ✅ |
| Create goals | ✅ | ✅ | ✅ |
| Log sessions | ✅ | ✅ | ✅ |
| Issue credentials | ✅ | ✅ | ✅ |
| Create nuggets | ✅ | ✅ | ✅ |
| View B-BBEE report | ✅ | ❌ | ❌ |
| Export data | ✅ | ✅ | ✅ |

---

## 6. **DATA MODELS**

### 6.1 User Model

```typescript
interface User {
  id: string;
  email: string;
  password_hash: string;
  first_name: string;
  last_name: string;
  role: 'mentor' | 'mentee' | 'admin';
  avatar_initials?: string;
  job_title?: string;
  organization?: string;
  department?: string;
  bio?: string;
  phone?: string;
  linkedin_url?: string;
  timezone: string;
  credibility_score: number;
  credentials_earned: number;
  cpd_hours: number;
  cohort?: string;
  status: 'active' | 'inactive' | 'pending';
  last_login?: Date;
  profile_image_url?: string;
  created_at: Date;
  updated_at: Date;
  deleted: boolean;
}
```

### 6.2 Message Model

```typescript
interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  recipient_id: string;
  message_text: string;
  message_type: 'text' | 'file' | 'image' | 'voice_note';
  attachment_url?: string;
  is_read: boolean;
  read_at?: Date;
  sent_at: Date;
  is_ai_suggested: boolean;
  created_at: Date;
  updated_at: Date;
  deleted: boolean;
}
```

### 6.3 Goal Model

```typescript
interface Goal {
  id: string;
  relationship_id: string;
  mentee_id: string;
  mentor_id: string;
  goal_title: string;
  goal_description?: string;
  category: 'career' | 'skills' | 'leadership' | 'personal' | 'technical' | 'business';
  is_smart: boolean;
  specific?: string;
  measurable?: string;
  achievable?: string;
  relevant?: string;
  time_bound?: Date;
  status: 'not-started' | 'in-progress' | 'at-risk' | 'completed' | 'abandoned';
  progress_percentage: number;
  priority: 'high' | 'medium' | 'low';
  milestones?: string[];
  evidence_url?: string;
  ai_suggestions?: string;
  created_date: Date;
  completed_date?: Date;
  credential_issued: boolean;
  created_at: Date;
  updated_at: Date;
  deleted: boolean;
}
```

### 6.4 Credential Model

```typescript
interface Credential {
  id: string;
  credential_code: string;
  recipient_id: string;
  issuer_id: string;
  skill_name: string;
  proficiency_level: 'foundation' | 'intermediate' | 'advanced' | 'expert';
  category: 'technical' | 'leadership' | 'communication' | 'business' | 'personal';
  evidence: string;
  context?: string;
  impact?: string;
  blockchain_hash?: string;
  verification_url?: string;
  qr_code_url?: string;
  cpd_hours: number;
  issue_date: Date;
  expiry_date?: Date;
  status: 'active' | 'expired' | 'revoked';
  linkedin_shared: boolean;
  endorsements: number;
  related_goal_id?: string;
  created_at: Date;
  updated_at: Date;
  deleted: boolean;
}
```

---

## 7. **FILE STRUCTURE**

```
DiscoveryMELAOS/
├── index.html                      # Homepage
├── login.html                      # Authentication
├── mentor-dashboard.html           # Mentor dashboard
├── mentee-dashboard.html           # Mentee dashboard
├── admin-dashboard.html            # Admin dashboard
├── messages.html                   # Messaging interface
├── scheduler.html                  # Session scheduling
├── goals.html                      # Goal tracking
├── sessions.html                   # Session logging
├── profile.html                    # User profile
├── settings.html                   # Account settings
├── knowledge-library.html          # Knowledge library
├── create-nugget.html              # Nugget creation
├── credentials.html                # Credential issuance
├── my-credentials.html             # Credential portfolio
├── verify.html                     # Public verification
├── cpd-tracker.html                # CPD tracking
├── admin-bbee-report.html          # B-BBEE reporting
│
├── css/
│   ├── design-system.css           # Foundation styles (11 KB)
│   ├── dashboard.css               # Dashboard components (13 KB)
│   ├── messages.css                # Messaging styles (4 KB)
│   ├── credentials.css             # Sprint 4 styles (28 KB)
│   ├── ai-twin.css                 # AI assistant (6 KB)
│   ├── homepage.css                # Homepage styles (5 KB)
│   └── auth.css                    # Authentication (3 KB)
│
├── js/
│   ├── dashboard.js                # Dashboard logic (5 KB)
│   ├── messages.js                 # Messaging logic (14 KB)
│   ├── scheduler.js                # Scheduling logic (11 KB)
│   ├── goals.js                    # Goals logic (16 KB)
│   ├── sessions.js                 # Sessions logic (11 KB)
│   ├── profile.js                  # Profile logic (5 KB)
│   ├── settings.js                 # Settings logic (5 KB)
│   ├── ai-twin.js                  # AI assistant (7 KB)
│   ├── credentials.js              # Credentials logic (15 KB)
│   ├── knowledge-nuggets.js        # Nuggets logic (13 KB)
│   └── blockchain-verify.js        # Verification logic
│
├── docs/
│   ├── README.md                   # Project overview
│   ├── TECHNICAL-DOCUMENTATION.md  # This file
│   ├── FULL-INTEGRATION-COMPLETE.md # Build documentation
│   ├── QUICK-START.md              # Quick start guide
│   └── INDEX.md                    # File navigation
│
└── assets/
    ├── images/                     # Image assets
    ├── icons/                      # Icon files
    └── fonts/                      # Custom fonts
```

---

## 8. **INTEGRATION POINTS**

### 8.1 External Services Integration

**Blockchain (Ethereum):**
```javascript
// Smart Contract Interface
const credentialContract = {
  address: '0x...',
  abi: [ ... ],
  methods: {
    issueCredential(recipient, skillHash, evidence),
    verifyCredential(credentialId),
    revokeCredential(credentialId)
  }
};

// Issue credential on blockchain
async function recordOnBlockchain(credentialData) {
  const hash = await web3.utils.keccak256(JSON.stringify(credentialData));
  const tx = await credentialContract.methods.issueCredential(
    credentialData.recipient,
    hash,
    credentialData.evidence
  ).send({ from: issuerAddress });
  return tx.transactionHash;
}
```

**AI Services (OpenAI):**
```javascript
// Voice transcription
const transcription = await openai.audio.transcriptions.create({
  file: audioFile,
  model: "whisper-1"
});

// Content enhancement
const enhancement = await openai.chat.completions.create({
  model: "gpt-4",
  messages: [
    { role: "system", content: "Enhance this knowledge nugget..." },
    { role: "user", content: userContent }
  ]
});
```

**Email (SendGrid):**
```javascript
const sgMail = require('@sendgrid/mail');

await sgMail.send({
  to: user.email,
  from: 'noreply@discoverymelaos.com',
  subject: 'New Credential Issued',
  html: credentialEmailTemplate
});
```

**Calendar (Google Calendar API):**
```javascript
const event = {
  summary: 'Mentorship Session',
  start: { dateTime: session.session_date },
  end: { dateTime: calculateEndTime(session) },
  attendees: [
    { email: mentor.email },
    { email: mentee.email }
  ]
};

await calendar.events.insert({
  calendarId: 'primary',
  resource: event
});
```

### 8.2 WebSocket Events

```javascript
// Real-time messaging
socket.on('message:new', (message) => {
  renderNewMessage(message);
  showNotification('New message received');
});

// Session reminders
socket.on('session:reminder', (session) => {
  showNotification(`Session starting in 1 hour`);
});

// Goal updates
socket.on('goal:completed', (goal) => {
  updateGoalStatus(goal);
  suggestCredential(goal);
});
```

---

## 9. **SECURITY IMPLEMENTATION**

### 9.1 Data Protection

**Encryption at Rest:**
- Database encryption using PostgreSQL's built-in encryption
- Sensitive fields (passwords) hashed with bcrypt (cost factor: 12)
- File encryption for uploaded documents

**Encryption in Transit:**
- TLS 1.3 for all HTTPS connections
- Certificate pinning for mobile apps
- Secure WebSocket connections (WSS)

### 9.2 Input Validation

```javascript
// Server-side validation
const userSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/),
  first_name: Joi.string().min(2).max(50).required(),
  last_name: Joi.string().min(2).max(50).required(),
  role: Joi.string().valid('mentor', 'mentee', 'admin').required()
});

// Sanitization
const sanitizedInput = DOMPurify.sanitize(userInput);
```

### 9.3 SQL Injection Prevention

```javascript
// Use parameterized queries
const user = await db.query(
  'SELECT * FROM users WHERE email = $1',
  [email]
);

// OR use ORM (e.g., TypeORM, Prisma)
const user = await User.findOne({ where: { email } });
```

### 9.4 XSS Prevention

```javascript
// Content Security Policy headers
app.use(helmet.contentSecurityPolicy({
  directives: {
    defaultSrc: ["'self'"],
    scriptSrc: ["'self'", "'unsafe-inline'"],
    styleSrc: ["'self'", "'unsafe-inline'"],
    imgSrc: ["'self'", "data:", "https:"]
  }
}));

// Output encoding
const safeHTML = escapeHtml(userGeneratedContent);
```

### 9.5 CSRF Protection

```javascript
// CSRF token generation
app.use(csrf({ cookie: true }));

// Include in forms
<input type="hidden" name="_csrf" value="<%= csrfToken %>">
```

### 9.6 Rate Limiting

```javascript
const rateLimit = require('express-rate-limit');

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per window
  message: 'Too many requests from this IP'
});

app.use('/api/', apiLimiter);
```

---

## 10. **DEPLOYMENT GUIDE**

### 10.1 Prerequisites

- Node.js 18+ or Python 3.10+
- PostgreSQL 14+
- Redis 6+
- Docker & Docker Compose (recommended)
- SSL Certificate
- Domain name

### 10.2 Environment Variables

```bash
# .env.production
NODE_ENV=production
PORT=3000

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/discoverymelaos
DATABASE_SSL=true
DATABASE_POOL_MIN=2
DATABASE_POOL_MAX=10

# Redis
REDIS_URL=redis://localhost:6379
REDIS_PASSWORD=your_redis_password

# JWT
JWT_SECRET=your_very_secure_secret_key_here
JWT_EXPIRY=24h
JWT_REFRESH_EXPIRY=7d

# External Services
OPENAI_API_KEY=sk-...
SENDGRID_API_KEY=SG...
BLOCKCHAIN_PROVIDER_URL=https://mainnet.infura.io/v3/...
BLOCKCHAIN_PRIVATE_KEY=0x...

# Storage
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=discoverymelaos-uploads
AWS_REGION=af-south-1

# Application
APP_URL=https://discoverymelaos.com
FRONTEND_URL=https://discoverymelaos.com
API_URL=https://api.discoverymelaos.com

# CORS
CORS_ORIGIN=https://discoverymelaos.com

# Monitoring
SENTRY_DSN=https://...
LOG_LEVEL=info
```

### 10.3 Docker Deployment

**docker-compose.yml:**
```yaml
version: '3.8'

services:
  # Backend API
  api:
    build: ./backend
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=${DATABASE_URL}
      - REDIS_URL=redis://redis:6379
    depends_on:
      - postgres
      - redis
    restart: always

  # PostgreSQL Database
  postgres:
    image: postgres:14-alpine
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      - POSTGRES_DB=discoverymelaos
      - POSTGRES_USER=${DB_USER}
      - POSTGRES_PASSWORD=${DB_PASSWORD}
    restart: always

  # Redis Cache
  redis:
    image: redis:6-alpine
    volumes:
      - redis_data:/data
    command: redis-server --requirepass ${REDIS_PASSWORD}
    restart: always

  # Nginx Reverse Proxy
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf
      - ./frontend:/usr/share/nginx/html
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - api
    restart: always

volumes:
  postgres_data:
  redis_data:
```

### 10.4 Database Migration

```bash
# Run migrations
npm run migrate:up

# Rollback
npm run migrate:down

# Seed data
npm run db:seed
```

**Migration Script Example:**
```javascript
// migrations/001_create_users_table.js
exports.up = async function(knex) {
  await knex.schema.createTable('users', (table) => {
    table.uuid('id').primary();
    table.string('email', 255).unique().notNullable();
    table.string('password_hash', 255).notNullable();
    table.string('first_name', 100).notNullable();
    table.string('last_name', 100).notNullable();
    table.enum('role', ['mentor', 'mentee', 'admin']).notNullable();
    table.timestamps(true, true);
    table.boolean('deleted').defaultTo(false);
    
    table.index('email');
    table.index('role');
  });
};

exports.down = async function(knex) {
  await knex.schema.dropTable('users');
};
```

### 10.5 Nginx Configuration

```nginx
# nginx.conf
server {
    listen 80;
    server_name discoverymelaos.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name discoverymelaos.com;

    ssl_certificate /etc/nginx/ssl/fullchain.pem;
    ssl_certificate_key /etc/nginx/ssl/privkey.pem;
    
    # Frontend
    location / {
        root /usr/share/nginx/html;
        try_files $uri $uri/ /index.html;
    }
    
    # API
    location /api/ {
        proxy_pass http://api:3000/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
    
    # WebSocket
    location /socket.io/ {
        proxy_pass http://api:3000/socket.io/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

### 10.6 Production Checklist

- [ ] SSL certificate installed and configured
- [ ] Environment variables set
- [ ] Database migrations run
- [ ] Database backups configured
- [ ] Redis configured with password
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] Security headers set (CSP, HSTS, etc.)
- [ ] Monitoring tools configured (Sentry, NewRelic)
- [ ] Log aggregation set up
- [ ] CDN configured for static assets
- [ ] Email service configured
- [ ] Blockchain connection tested
- [ ] Load balancer configured (if applicable)
- [ ] Auto-scaling configured (if using cloud)
- [ ] Disaster recovery plan documented

---

## 11. **TESTING STRATEGY**

### 11.1 Testing Pyramid

```
        ▲
       ╱ ╲
      ╱ E2E ╲           10% - End-to-End Tests
     ╱───────╲
    ╱ Integration╲      30% - Integration Tests
   ╱─────────────╲
  ╱  Unit Tests   ╲     60% - Unit Tests
 ╱─────────────────╲
```

### 11.2 Unit Tests

```javascript
// Example: User service unit test
describe('UserService', () => {
  describe('createUser', () => {
    it('should create a new user with valid data', async () => {
      const userData = {
        email: 'test@example.com',
        password: 'SecurePass123!',
        first_name: 'Test',
        last_name: 'User',
        role: 'mentee'
      };
      
      const user = await UserService.createUser(userData);
      
      expect(user.id).toBeDefined();
      expect(user.email).toBe(userData.email);
      expect(user.password_hash).not.toBe(userData.password);
    });
    
    it('should throw error for duplicate email', async () => {
      await expect(
        UserService.createUser({ email: 'existing@example.com', ... })
      ).rejects.toThrow('Email already exists');
    });
  });
});

// Run: npm test
// Coverage target: 80%+
```

### 11.3 Integration Tests

```javascript
// Example: API endpoint integration test
describe('POST /api/tables/users', () => {
  it('should create user and return 201', async () => {
    const response = await request(app)
      .post('/api/tables/users')
      .send({
        email: 'newuser@test.com',
        password: 'SecurePass123!',
        first_name: 'New',
        last_name: 'User',
        role: 'mentee'
      })
      .expect(201);
      
    expect(response.body.id).toBeDefined();
    expect(response.body.email).toBe('newuser@test.com');
  });
});

// Run: npm run test:integration
```

### 11.4 End-to-End Tests

```javascript
// Example: Playwright E2E test
test('mentor can issue credential to mentee', async ({ page }) => {
  // Login as mentor
  await page.goto('https://discoverymelaos.com/login.html');
  await page.fill('#email', 'mentor@test.com');
  await page.fill('#password', 'password123');
  await page.click('button[type="submit"]');
  
  // Navigate to credentials page
  await page.click('a[href="credentials.html"]');
  
  // Issue credential
  await page.click('button:has-text("Issue Credential")');
  await page.selectOption('#menteeSelect', 'mentee-001');
  await page.fill('#skillName', 'Public Speaking');
  await page.click('button:has-text("Issue")');
  
  // Verify success
  await expect(page.locator('.success-message')).toBeVisible();
});

// Run: npm run test:e2e
```

### 11.5 Performance Tests

```javascript
// Example: Load test with k6
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 100, // 100 virtual users
  duration: '5m',
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% of requests under 500ms
  },
};

export default function() {
  const res = http.get('https://discoverymelaos.com/api/tables/users?limit=100');
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });
  sleep(1);
}

// Run: k6 run load-test.js
```

### 11.6 Security Tests

```bash
# OWASP ZAP Security Scan
docker run -t owasp/zap2docker-stable zap-baseline.py \
  -t https://discoverymelaos.com \
  -r security-report.html

# Dependency vulnerability scan
npm audit
npm audit fix

# SQL injection testing
sqlmap -u "https://api.discoverymelaos.com/tables/users?id=1"
```

---

## 12. **PERFORMANCE OPTIMIZATION**

### 12.1 Database Optimization

**Indexing Strategy:**
```sql
-- Primary indexes (already created with schema)
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- Composite indexes for common queries
CREATE INDEX idx_sessions_mentor_date ON sessions(mentor_id, session_date);
CREATE INDEX idx_goals_mentee_status ON goals(mentee_id, status);
CREATE INDEX idx_messages_conversation_sent ON messages(conversation_id, sent_at);

-- Full-text search
CREATE INDEX idx_knowledge_nuggets_fulltext ON knowledge_nuggets 
  USING GIN (to_tsvector('english', title || ' ' || content));
```

**Query Optimization:**
```sql
-- Use EXPLAIN ANALYZE to identify slow queries
EXPLAIN ANALYZE
SELECT * FROM users WHERE role = 'mentor' AND status = 'active';

-- Avoid N+1 queries - use JOINs
SELECT 
  u.*,
  COUNT(c.id) as credentials_count
FROM users u
LEFT JOIN credentials c ON c.recipient_id = u.id
WHERE u.role = 'mentee'
GROUP BY u.id;
```

### 12.2 Caching Strategy

```javascript
// Redis caching
const redis = require('redis');
const client = redis.createClient();

// Cache user data
async function getUser(userId) {
  const cached = await client.get(`user:${userId}`);
  if (cached) return JSON.parse(cached);
  
  const user = await db.query('SELECT * FROM users WHERE id = $1', [userId]);
  await client.setEx(`user:${userId}`, 3600, JSON.stringify(user));
  return user;
}

// Cache invalidation
async function updateUser(userId, updates) {
  await db.query('UPDATE users SET ... WHERE id = $1', [userId]);
  await client.del(`user:${userId}`); // Invalidate cache
}
```

### 12.3 Asset Optimization

```javascript
// Frontend optimization
// 1. Minify CSS/JS
npm run build:production

// 2. Image optimization
const sharp = require('sharp');
await sharp('input.jpg')
  .resize(800, 600)
  .jpeg({ quality: 80 })
  .toFile('output.jpg');

// 3. Enable compression
app.use(compression());

// 4. CDN integration
<link rel="stylesheet" href="https://cdn.discoverymelaos.com/css/styles.min.css">
```

### 12.4 API Response Time Targets

- **Fast:** < 100ms (95th percentile)
- **Acceptable:** < 500ms (99th percentile)
- **Maximum:** < 2000ms (100th percentile)

---

## 13. **MONITORING & LOGGING**

### 13.1 Application Monitoring

**Metrics to Track:**
- Request rate (requests/second)
- Response time (p50, p95, p99)
- Error rate (%)
- CPU usage (%)
- Memory usage (MB)
- Database connections (active/total)
- Cache hit rate (%)

**Tools:**
```javascript
// Prometheus metrics
const prometheus = require('prom-client');

const httpRequestDuration = new prometheus.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code']
});

// NewRelic APM
require('newrelic');

// Sentry error tracking
const Sentry = require('@sentry/node');
Sentry.init({ dsn: process.env.SENTRY_DSN });
```

### 13.2 Logging Strategy

```javascript
// Winston logger
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  defaultMeta: { service: 'discoverymelaos-api' },
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

// Log levels: error, warn, info, http, verbose, debug, silly

logger.info('User logged in', { userId: 'mentor-001', timestamp: new Date() });
logger.error('Database connection failed', { error: err.message });
```

### 13.3 Database Monitoring

```sql
-- Monitor slow queries
SELECT 
  query,
  mean_exec_time,
  calls
FROM pg_stat_statements
WHERE mean_exec_time > 100
ORDER BY mean_exec_time DESC
LIMIT 10;

-- Monitor database connections
SELECT 
  count(*) as total_connections,
  count(*) FILTER (WHERE state = 'active') as active_connections
FROM pg_stat_activity;
```

### 13.4 Alerting Rules

```yaml
# Alertmanager configuration
groups:
  - name: api_alerts
    rules:
      - alert: HighErrorRate
        expr: rate(http_requests_total{status=~"5.."}[5m]) > 0.05
        annotations:
          summary: "High error rate detected"
          
      - alert: SlowResponseTime
        expr: histogram_quantile(0.95, http_request_duration_seconds) > 1
        annotations:
          summary: "API response time degraded"
          
      - alert: DatabaseConnectionsHigh
        expr: pg_stat_database_numbackends > 80
        annotations:
          summary: "Database connections near limit"
```

---

## 14. **TROUBLESHOOTING GUIDE**

### 14.1 Common Issues

**Issue: 404 Errors on page links**
```
Symptom: Clicking navigation links shows "Page not found"
Cause: Missing HTML files or incorrect paths
Solution:
1. Check file exists in project root
2. Verify path in href attribute
3. Run: ls -la to list all files
```

**Issue: API calls failing**
```
Symptom: Console shows "Failed to fetch" errors
Cause: CORS issues or API endpoint not accessible
Solution:
1. Check CORS headers are set
2. Verify API base URL is correct
3. Test endpoint with curl:
   curl -X GET https://api.discoverymelaos.com/tables/users
```

**Issue: Database connection errors**
```
Symptom: "Connection refused" or "Too many connections"
Cause: Database not running or connection pool exhausted
Solution:
1. Check PostgreSQL is running: systemctl status postgresql
2. Verify connection string in .env
3. Increase connection pool size
4. Check for connection leaks in code
```

**Issue: Slow page loads**
```
Symptom: Pages take >3 seconds to load
Cause: Large JavaScript files, no caching, slow API calls
Solution:
1. Minify CSS/JS files
2. Enable browser caching
3. Implement Redis caching for API responses
4. Optimize database queries (add indexes)
5. Use CDN for static assets
```

### 14.2 Debug Mode

```javascript
// Enable debug logging
localStorage.setItem('debug', 'true');

// Console logging
if (localStorage.getItem('debug') === 'true') {
  console.log('API Response:', data);
  console.log('State:', currentState);
}

// Network monitoring
// Open DevTools -> Network tab -> Filter by XHR to see API calls
```

### 14.3 Health Check Endpoints

```javascript
// GET /health
app.get('/health', async (req, res) => {
  const checks = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    database: await checkDatabase(),
    redis: await checkRedis(),
    external_services: {
      openai: await checkOpenAI(),
      blockchain: await checkBlockchain()
    }
  };
  
  const isHealthy = Object.values(checks).every(c => c.status === 'ok');
  res.status(isHealthy ? 200 : 503).json(checks);
});
```

---

## 15. **FUTURE ENHANCEMENTS**

### 15.1 Sprint 5 Roadmap (Backend Integration)

**Week 1-2: Backend Setup**
- Set up Node.js/NestJS or Python/FastAPI project
- Configure PostgreSQL database
- Implement JWT authentication
- Create base API structure

**Week 3: Core Features**
- User management API
- Mentorship relationships API
- Real-time messaging with WebSocket
- Session scheduling API

**Week 4: Advanced Features**
- Blockchain integration (Ethereum)
- AI services integration (OpenAI Whisper, GPT-4)
- File upload to S3
- Email notifications

### 15.2 Sprint 6 Roadmap (Security & Launch)

**Week 1: Security Audit**
- POPIA compliance review
- Penetration testing
- Vulnerability scanning
- Security headers implementation

**Week 2: Testing**
- Load testing (500+ concurrent users)
- End-to-end testing
- UAT with Discovery
- Bug fixes

**Week 3: Pre-Launch**
- Create training materials
- User documentation
- Admin guides
- Video tutorials

**Week 4: Launch**
- Deploy to production
- Monitor system health
- On-call support
- Launch Cohort 1 (May 2026)

### 15.3 Future Features (Post-Launch)

**Q3 2026:**
- Mobile apps (iOS & Android)
- Video calling integration
- Advanced analytics dashboard
- AI-powered matching algorithm
- Gamification system

**Q4 2026:**
- Multi-language support
- Dark mode
- Offline mode
- Advanced reporting
- API for third-party integrations

**2027+:**
- Machine learning recommendations
- Predictive analytics
- Virtual reality mentorship sessions
- NFT credentials
- Decentralized autonomous organization (DAO)

---

## 16. **APPENDICES**

### 16.1 Glossary

- **CPD:** Continuing Professional Development
- **B-BBEE:** Broad-Based Black Economic Empowerment (South Africa)
- **JWT:** JSON Web Token
- **CORS:** Cross-Origin Resource Sharing
- **CRUD:** Create, Read, Update, Delete
- **ORM:** Object-Relational Mapping
- **CDN:** Content Delivery Network
- **SMART:** Specific, Measurable, Achievable, Relevant, Time-bound

### 16.2 References

- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Express.js Documentation](https://expressjs.com/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
- [OWASP Security Guidelines](https://owasp.org/)
- [Ethereum Smart Contracts](https://ethereum.org/en/developers/docs/smart-contracts/)

### 16.3 Support Contacts

**Technical Support:**
- Email: tech@zuzaventures.com
- Slack: #discoverymelaos-tech
- Emergency: +27 XX XXX XXXX

**Product Support:**
- Email: support@discoverymelaos.com
- Discovery Contact: Grace Mokwena

---

## 📝 **DOCUMENT CHANGE LOG**

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | 2025-12-05 | ZuZa Ventures | Initial comprehensive technical documentation |

---

## ✅ **SIGN-OFF**

**Document Status:** Complete  
**Review Status:** Pending Review  
**Approval Required From:**
- [ ] Technical Lead
- [ ] Product Owner
- [ ] Security Team
- [ ] Discovery Stakeholders

---

**END OF TECHNICAL DOCUMENTATION**

**For questions or clarifications, contact:** tech@zuzaventures.com

© 2025 ZuZa Ventures. Proprietary and Confidential.

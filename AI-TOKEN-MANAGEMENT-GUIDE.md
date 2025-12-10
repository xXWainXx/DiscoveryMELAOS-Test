# AI Token Management System - DiscoveryMELAOS

**Version:** 1.0  
**Last Updated:** January 8, 2026  
**Author:** ZuZa Ventures Technical Team

---

## 🚨 Executive Summary

**The Challenge:** AI-powered features (GPT-4, Whisper, Digital Twin) consume API tokens that cost real money. Without proper monitoring and limits, a single client could inadvertently consume thousands of dollars in AI credits per month.

**The Solution:** Comprehensive token tracking, quota management, real-time alerts, and cost optimization tools that protect platform profitability while delivering AI value to customers.

**Business Impact:**
- ✅ **Prevents runaway costs** - Hard limits and soft warnings protect margins
- ✅ **Enables tiered pricing** - Different quotas for Free/Basic/Professional/Enterprise
- ✅ **Provides transparency** - Clients see exactly how they're using AI resources
- ✅ **Automates compliance** - Alerts trigger before budget overages
- ✅ **Optimizes spend** - Auto-switch to cheaper models for simple tasks

---

## 📊 Database Architecture

### Table 1: `ai_token_usage` (Detailed Activity Log)

**Purpose:** Track every AI API call for billing, debugging, and optimization.

| Field | Type | Description |
|-------|------|-------------|
| `id` | text | Unique record ID |
| `user_id` | text | User who made request |
| `feature` | text | AI feature used (options: knowledge_nugget_creation, digital_twin_chat, nugget_summarization, voice_transcription, goal_suggestions, session_insights) |
| `model` | text | AI model (gpt-4, gpt-3.5-turbo, whisper-1) |
| `prompt_tokens` | number | Tokens in input prompt |
| `completion_tokens` | number | Tokens in AI response |
| `total_tokens` | number | Sum of prompt + completion |
| `estimated_cost` | number | Cost in USD |
| `request_timestamp` | datetime | When request was made |
| `response_time_ms` | number | API latency |
| `success` | bool | Whether request succeeded |
| `error_message` | text | Error details if failed |
| `organization_id` | text | Organization/tenant ID |
| `session_id` | text | User session ID |

**Example Row:**
```json
{
  "user_id": "USER-001",
  "feature": "knowledge_nugget_creation",
  "model": "gpt-4",
  "prompt_tokens": 405,
  "completion_tokens": 487,
  "total_tokens": 892,
  "estimated_cost": 0.0267,
  "request_timestamp": "2026-01-08T14:23:15Z",
  "response_time_ms": 2341,
  "success": true,
  "organization_id": "ORG-DISCOVERY-001"
}
```

---

### Table 2: `ai_quota_limits` (Organization Quotas)

**Purpose:** Define monthly limits, alert thresholds, and overage policies per organization.

| Field | Type | Description |
|-------|------|-------------|
| `id` | text | Unique record ID |
| `organization_id` | text | Organization/tenant ID |
| `tier` | text | Subscription tier (free, basic, professional, enterprise) |
| `monthly_token_limit` | number | Max tokens per month |
| `current_month_usage` | number | Tokens used this month |
| `monthly_cost_limit` | number | Max cost per month in USD |
| `current_month_cost` | number | Cost accrued this month |
| `alert_threshold_percent` | number | Alert at X% of quota (e.g., 80) |
| `hard_limit_enabled` | bool | Block requests when quota exceeded |
| `notification_emails` | array | Email addresses for alerts |
| `last_alert_sent` | datetime | Last alert timestamp |
| `quota_reset_date` | datetime | When quota resets (monthly) |
| `overage_allowed` | bool | Allow usage beyond quota |
| `overage_rate_multiplier` | number | Cost multiplier for overage (e.g., 1.5x) |

**Example Row (Discovery Enterprise):**
```json
{
  "organization_id": "ORG-DISCOVERY-001",
  "tier": "enterprise",
  "monthly_token_limit": 10000000,
  "current_month_usage": 2347891,
  "monthly_cost_limit": 2000,
  "current_month_cost": 469.58,
  "alert_threshold_percent": 80,
  "hard_limit_enabled": false,
  "notification_emails": ["hilton@zuzaventures.com", "it@discovery.co.za"],
  "quota_reset_date": "2026-02-01T00:00:00Z",
  "overage_allowed": true,
  "overage_rate_multiplier": 1.5
}
```

---

## 💰 Pricing Model

### OpenAI API Costs (January 2026 Pricing)

| Model | Input (1K tokens) | Output (1K tokens) |
|-------|-------------------|--------------------|
| **GPT-4 Turbo** | $0.01 | $0.03 |
| **GPT-3.5 Turbo** | $0.0005 | $0.0015 |
| **Whisper** | $0.006 per minute | - |

### Example Costs Per Feature

**Knowledge Nugget Creation (GPT-4):**
- Average prompt: 400 tokens
- Average completion: 500 tokens
- **Cost per nugget: $0.025**

**Digital Twin Chat (GPT-3.5):**
- Average prompt: 150 tokens
- Average completion: 200 tokens
- **Cost per conversation: $0.00038**

**Voice Transcription (Whisper):**
- Average recording: 2 minutes
- **Cost per transcription: $0.012**

### Recommended Tier Quotas

| Tier | Monthly Token Limit | Monthly Cost Budget | Typical Use Case |
|------|---------------------|---------------------|------------------|
| **Free** | 100,000 | $5 | 4 nuggets, 200 chats, 8 transcriptions |
| **Basic** | 500,000 | $25 | 20 nuggets, 1,000 chats, 40 transcriptions |
| **Professional** | 2,000,000 | $400 | 80 nuggets, 4,000 chats, 160 transcriptions |
| **Enterprise** | 10,000,000+ | $2,000+ | Unlimited for large organizations |

---

## 🔔 Alert System Architecture

### Alert Triggers

1. **80% Quota Warning (Soft Alert)**
   - Email sent to `notification_emails`
   - Dashboard banner: "⚠️ Warning: 80% quota used"
   - Action: None, informational only

2. **90% Quota Critical (Hard Warning)**
   - Email sent with "URGENT" flag
   - Dashboard banner turns red: "🚨 Critical: 90% quota used"
   - Slack notification (if enabled)
   - Action: Admin review recommended

3. **100% Quota Exceeded**
   - If `hard_limit_enabled: true` → Block all AI requests
   - If `overage_allowed: true` → Continue with 1.5x cost multiplier
   - Immediate email alert to billing contacts
   - Dashboard shows "Quota Exceeded" status

4. **Daily Cost Spike (Anomaly Detection)**
   - If today's cost > 3x average daily cost
   - Email alert: "Unusual AI usage detected"
   - Suggest investigation for misconfigured features

### Email Alert Template

```
Subject: [DiscoveryMELAOS] AI Token Quota Alert - 80% Used

Dear Discovery Admin,

Your organization has used 80% of the monthly AI token quota.

**Current Usage:**
- Tokens Used: 8,000,000 / 10,000,000 (80%)
- Cost Accrued: $1,600 / $2,000 (80%)
- Days Remaining: 15 days until quota reset

**Top Consumers:**
1. Knowledge Nugget Creation: 45% of usage
2. Digital Twin Chat: 30% of usage
3. Voice Transcription: 25% of usage

**Recommended Actions:**
- Monitor usage closely for remainder of month
- Consider upgrading to higher tier if consistent overage
- Review AI feature settings for optimization opportunities

View detailed analytics: https://discoverymelaos.com/ai-token-management

Questions? Contact support@zuzaventures.com or +27 72 900 7001.

Best regards,
DiscoveryMELAOS Platform Team
```

---

## ⚙️ Cost Optimization Features

### 1. Auto-Switch to GPT-3.5 for Simple Tasks

**How it works:**
- Analyze prompt complexity using heuristics
- If prompt < 200 tokens and no context required → Use GPT-3.5
- **Savings:** 70% cost reduction ($0.01 → $0.001 per 1K tokens)

**Eligible Use Cases:**
- Digital Twin simple Q&A
- Goal suggestions (short prompts)
- Quick summarization

**Not Eligible:**
- Knowledge nugget creation (requires GPT-4 quality)
- Complex mentorship guidance
- Long-context conversations

**Implementation:**
```javascript
function selectModel(prompt, feature) {
    if (feature === 'digital_twin_chat' && prompt.length < 600) {
        return 'gpt-3.5-turbo'; // 70% cheaper
    }
    return 'gpt-4'; // Default for quality
}
```

---

### 2. Response Caching

**How it works:**
- Store common AI responses in Redis cache
- Cache key: Hash of prompt + feature + model
- TTL: 7 days for static content, 1 hour for dynamic

**High-Value Cache Candidates:**
- Digital Twin FAQ responses ("How do I set a goal?")
- Standard goal suggestions for common roles
- Knowledge nugget summaries for popular topics

**Savings:** 90% reduction in redundant API calls

**Implementation:**
```javascript
async function getCachedOrFetch(prompt, model) {
    const cacheKey = hash(prompt + model);
    const cached = await redis.get(cacheKey);
    
    if (cached) {
        return JSON.parse(cached); // $0 cost
    }
    
    const response = await openai.chat.completions.create({...});
    await redis.setex(cacheKey, 86400, JSON.stringify(response));
    return response;
}
```

---

### 3. Prompt Compression

**How it works:**
- Remove unnecessary whitespace
- Strip HTML tags from user inputs
- Summarize long conversation history

**Savings:** 15-20% token reduction

**Example:**
```javascript
// Before (450 tokens):
const prompt = `
    You are a helpful AI Digital Twin assistant for a mentorship platform.
    The user has asked the following question:
    
    ${userQuestion}
    
    Please provide a detailed and helpful response based on...
`;

// After (360 tokens):
const prompt = `AI assistant for mentorship. Q: ${userQuestion}. Respond helpfully.`;
```

---

### 4. Per-User Rate Limiting

**How it works:**
- Track API calls per user per hour
- Default limit: 50 requests/hour
- Prevents abuse and runaway costs

**Implementation:**
```javascript
async function checkRateLimit(userId) {
    const key = `ratelimit:${userId}:${currentHour}`;
    const count = await redis.incr(key);
    
    if (count === 1) {
        await redis.expire(key, 3600); // 1 hour TTL
    }
    
    if (count > 50) {
        throw new Error('Rate limit exceeded. Try again in an hour.');
    }
}
```

---

## 📈 Monitoring & Analytics

### Real-Time Dashboard Metrics

1. **Total Tokens (This Month)**
   - Sum of all tokens across all organizations
   - Visual: Progress bar showing % of platform capacity

2. **Estimated Cost (MTD)**
   - Month-to-date spending
   - Compare to previous month (% change)

3. **Average Response Time**
   - Median API latency in seconds
   - Alert if > 5 seconds (performance issue)

4. **Success Rate**
   - % of successful API calls
   - Alert if < 95% (potential API issues)

### Organization-Level Metrics

- **Quota Usage:** X% of monthly limit
- **Cost Accrued:** $X of $Y budget
- **Top Features:** Which AI features consume most tokens
- **Peak Usage Hours:** When users most active

### Historical Trends

- **7-day usage chart:** Daily token consumption
- **30-day cost projection:** Estimated end-of-month cost
- **Feature breakdown:** Pie chart of token usage by feature

---

## 🔧 Backend Implementation Guide

### 1. API Middleware (Token Tracking)

Every AI API call should pass through this middleware:

```javascript
async function trackTokenUsage(req, res, next) {
    const startTime = Date.now();
    
    // Intercept OpenAI API call
    const originalResponse = await openai.chat.completions.create({
        model: req.body.model,
        messages: req.body.messages
    });
    
    const responseTime = Date.now() - startTime;
    
    // Calculate cost
    const cost = calculateCost(
        originalResponse.usage.prompt_tokens,
        originalResponse.usage.completion_tokens,
        req.body.model
    );
    
    // Log to database
    await db.ai_token_usage.create({
        user_id: req.user.id,
        organization_id: req.user.organization_id,
        feature: req.body.feature,
        model: req.body.model,
        prompt_tokens: originalResponse.usage.prompt_tokens,
        completion_tokens: originalResponse.usage.completion_tokens,
        total_tokens: originalResponse.usage.total_tokens,
        estimated_cost: cost,
        request_timestamp: new Date(),
        response_time_ms: responseTime,
        success: true,
        session_id: req.sessionId
    });
    
    // Update organization quota
    await updateQuotaUsage(req.user.organization_id, 
                           originalResponse.usage.total_tokens, 
                           cost);
    
    // Check for alerts
    await checkQuotaAlerts(req.user.organization_id);
    
    res.json(originalResponse);
}
```

---

### 2. Cost Calculation Function

```javascript
function calculateCost(promptTokens, completionTokens, model) {
    const pricing = {
        'gpt-4': { input: 0.00001, output: 0.00003 },
        'gpt-3.5-turbo': { input: 0.0000005, output: 0.0000015 },
        'whisper-1': { perMinute: 0.006 }
    };
    
    if (model === 'whisper-1') {
        // Whisper pricing is per minute, not tokens
        const minutes = promptTokens; // Pass minutes as promptTokens
        return minutes * pricing['whisper-1'].perMinute;
    }
    
    const inputCost = promptTokens * pricing[model].input;
    const outputCost = completionTokens * pricing[model].output;
    
    return inputCost + outputCost;
}
```

---

### 3. Quota Update Function

```javascript
async function updateQuotaUsage(organizationId, tokens, cost) {
    const quota = await db.ai_quota_limits.findOne({ 
        organization_id: organizationId 
    });
    
    await db.ai_quota_limits.update(
        { organization_id: organizationId },
        { 
            current_month_usage: quota.current_month_usage + tokens,
            current_month_cost: quota.current_month_cost + cost
        }
    );
}
```

---

### 4. Alert Check Function

```javascript
async function checkQuotaAlerts(organizationId) {
    const quota = await db.ai_quota_limits.findOne({ 
        organization_id: organizationId 
    });
    
    const usagePercent = (quota.current_month_usage / quota.monthly_token_limit) * 100;
    const costPercent = (quota.current_month_cost / quota.monthly_cost_limit) * 100;
    
    // Check if we need to send alert
    if (usagePercent >= quota.alert_threshold_percent) {
        const lastAlert = quota.last_alert_sent;
        const hoursSinceLastAlert = (Date.now() - new Date(lastAlert)) / (1000 * 60 * 60);
        
        // Don't spam alerts - only send once per 24 hours
        if (!lastAlert || hoursSinceLastAlert >= 24) {
            await sendQuotaAlert(quota, usagePercent, costPercent);
            
            await db.ai_quota_limits.update(
                { organization_id: organizationId },
                { last_alert_sent: new Date() }
            );
        }
    }
    
    // Check for hard limit
    if (quota.hard_limit_enabled && usagePercent >= 100) {
        throw new Error('AI quota exceeded. Contact admin to upgrade.');
    }
}
```

---

### 5. Email Alert Function

```javascript
async function sendQuotaAlert(quota, usagePercent, costPercent) {
    const severity = usagePercent >= 90 ? 'CRITICAL' : 'WARNING';
    
    const emailBody = `
        Subject: [DiscoveryMELAOS] ${severity}: AI Token Quota at ${usagePercent.toFixed(1)}%
        
        Your organization has used ${usagePercent.toFixed(1)}% of monthly AI quota.
        
        Current Usage:
        - Tokens: ${quota.current_month_usage.toLocaleString()} / ${quota.monthly_token_limit.toLocaleString()}
        - Cost: $${quota.current_month_cost.toFixed(2)} / $${quota.monthly_cost_limit.toFixed(2)}
        
        View details: https://discoverymelaos.com/ai-token-management
    `;
    
    for (const email of quota.notification_emails) {
        await sendEmail(email, emailBody);
    }
}
```

---

## 🚀 Deployment Checklist

### Phase 1: Database Setup (Week 1)
- [ ] Create `ai_token_usage` table in production
- [ ] Create `ai_quota_limits` table in production
- [ ] Seed initial quota data for existing organizations
- [ ] Set up database indexes for performance (organization_id, request_timestamp)

### Phase 2: Backend Integration (Week 2-3)
- [ ] Implement token tracking middleware on all AI endpoints
- [ ] Add cost calculation logic
- [ ] Build quota update mechanism
- [ ] Implement alert checking system
- [ ] Set up email notification service

### Phase 3: Frontend Dashboard (Week 4)
- [ ] Deploy `ai-token-management.html` page
- [ ] Add RESTful API endpoints for dashboard data
- [ ] Implement real-time refresh (polling every 30 seconds)
- [ ] Add CSV export functionality

### Phase 4: Testing & Optimization (Week 5)
- [ ] Load test with 10,000 simulated AI requests
- [ ] Verify alert emails send correctly at 80%, 90%, 100%
- [ ] Test hard limit blocking (quota exceeded)
- [ ] Confirm cost calculations match actual OpenAI bills

### Phase 5: Documentation & Training (Week 6)
- [ ] Train admin users on token management dashboard
- [ ] Create video tutorial for quota management
- [ ] Document standard operating procedures (SOPs)
- [ ] Prepare client-facing documentation

---

## 📚 SOPs (Standard Operating Procedures)

### SOP 1: Monthly Quota Review

**Frequency:** First Monday of each month  
**Owner:** Platform Administrator

**Steps:**
1. Log into admin dashboard → AI Token Management
2. Review previous month's usage across all organizations
3. Identify any orgs that exceeded 90% quota
4. Contact high-usage clients to discuss tier upgrades
5. Adjust quotas for upcoming month if needed
6. Export usage report and send to finance team for billing

---

### SOP 2: Responding to Quota Exceeded Alerts

**Trigger:** Email alert "AI quota exceeded"  
**Owner:** Customer Success Team

**Steps:**
1. **Immediate Response (< 1 hour):**
   - Email client acknowledging alert
   - Provide temporary quota increase (10% overage) if urgent
   
2. **Analysis (< 24 hours):**
   - Review usage dashboard to identify which feature caused spike
   - Check if spike is due to:
     - Legitimate increased usage (good problem)
     - Misconfigured feature (bug)
     - Abuse/runaway script (bad actor)
   
3. **Resolution:**
   - **Legitimate usage:** Propose tier upgrade
   - **Bug:** Disable feature, issue credit, fix bug
   - **Abuse:** Rate limit user, investigate account

4. **Follow-up:**
   - Document incident in CRM
   - Add notes to organization record
   - Schedule monthly check-in call

---

### SOP 3: Optimizing Token Costs for High-Usage Clients

**Trigger:** Client using > 80% quota consistently  
**Owner:** Solutions Architect

**Steps:**
1. **Audit Current Usage:**
   - Which features consume most tokens?
   - Are users creating unnecessary AI requests?
   
2. **Optimization Recommendations:**
   - Enable auto-switch to GPT-3.5 for simple tasks
   - Turn on response caching
   - Implement prompt compression
   - Set per-user rate limits
   
3. **Implementation:**
   - Apply optimizations to client's organization settings
   - Monitor for 7 days to measure impact
   
4. **Report Results:**
   - Calculate % cost reduction
   - Email client with savings summary
   - Document best practices for other clients

---

## 💡 Advanced Features (Future Roadmap)

### 1. Predictive Quota Alerts
- **Goal:** Alert clients *before* they hit quota based on usage trends
- **Method:** Machine learning model predicts end-of-month usage based on first 10 days
- **Impact:** Proactive upselling, better client experience

### 2. Per-User Quotas
- **Goal:** Limit individual users within an organization
- **Use Case:** Prevent single "power user" from consuming entire org quota
- **Implementation:** Add `user_monthly_limit` field to users table

### 3. Token Rollover
- **Goal:** Unused tokens carry over to next month (like cell phone minutes)
- **Use Case:** Reward efficient clients, reduce waste
- **Limit:** Max 20% rollover to prevent indefinite accumulation

### 4. AI Budget Forecasting
- **Goal:** Predict end-of-month cost within 10% accuracy
- **Method:** Exponential smoothing of daily usage patterns
- **Display:** Dashboard widget showing "Projected Month-End Cost: $1,847"

### 5. Multi-Region Pricing
- **Goal:** Different token costs for different geographic regions
- **Use Case:** Lower prices for emerging markets (Africa, India)
- **Implementation:** Add `region` field to quotas, adjust pricing table

---

## 🎯 Success Metrics

### Platform Health Metrics
- **Average cost per organization:** < $500/month
- **Quota overage rate:** < 5% of organizations
- **Alert response time:** < 1 hour
- **API failure rate:** < 1%

### Business Metrics
- **Tier upgrade rate:** 15% of orgs that hit 90% quota upgrade
- **Token cost as % of revenue:** < 20% (maintain 80% gross margin)
- **Client satisfaction (quota management):** > 4.5/5 stars

### Optimization Metrics
- **Cache hit rate:** > 30% (30% of requests served from cache)
- **GPT-3.5 usage ratio:** > 40% (reduce GPT-4 dependency)
- **Average tokens per request:** Decrease 10% year-over-year

---

## 🔐 Security & Compliance

### Data Privacy
- Token usage logs contain sensitive data (prompts, user IDs)
- **Retention policy:** Delete logs after 90 days (keep aggregated stats only)
- **Access control:** Only admins and finance team can view usage details
- **Encryption:** All logs encrypted at rest (AES-256)

### Audit Trail
- Every quota change logged with timestamp and admin user
- Email alerts stored for 2 years for dispute resolution
- CSV exports include digital signature for authenticity

### POPIA/GDPR Compliance
- Users can request deletion of their AI interaction history
- Anonymize user IDs in aggregated reports
- Provide data portability (export user's token usage)

---

## 📞 Support Contacts

**For Token Management Issues:**
- **Email:** support@zuzaventures.com
- **Phone:** +27 72 900 7001
- **Slack:** #ai-token-support (for partners)

**Escalation Path:**
1. Tier 1: Customer Success Team (responds < 2 hours)
2. Tier 2: Solutions Architect (responds < 4 hours)
3. Tier 3: CTO (responds < 24 hours)

---

## 📖 Glossary

- **Token:** Unit of text processed by AI model (~4 characters = 1 token)
- **Quota:** Maximum tokens allowed per month
- **Overage:** Usage beyond monthly quota
- **Hard Limit:** Block requests when quota exceeded
- **Soft Limit:** Allow overage with higher pricing
- **TTL (Time To Live):** Cache expiration time
- **MTD (Month To Date):** Current month's accumulated usage

---

**Document Version:** 1.0  
**Last Review:** January 8, 2026  
**Next Review:** February 1, 2026

© 2026 ZuZa Ventures. All rights reserved.

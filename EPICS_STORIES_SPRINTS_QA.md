# RAMZEE: Epics, User Stories, Sprints & Testing Backlogs
## Agile Planning for 5-8 Engineering Team

**Version**: 1.0  
**Team Size**: 5-8 Engineers  
**Sprint Duration**: 2 weeks  
**Planning Horizon**: 18 months (36 sprints)  
**Methodology**: Scrum with Kanban for flow control  

---

## Project Phases & Epic Structure

```
Phase 1: MVP (Sprints 1-8, 4 months) → URI Launch
Phase 2: Scale (Sprints 9-18, 5 months) → Northeast Expansion  
Phase 3: Monetize (Sprints 19-36, 9 months) → Series A Ready
```

---

# PHASE 1: MVP & URI LAUNCH (Sprints 1-8)

## Epic 1.1: Authentication & User Onboarding

### User Story 1.1.1: User Registration with URI NetID
**As a** URI student  
**I want to** sign up using my URI NetID  
**So that** I have instant campus verification

**Acceptance Criteria**:
- [ ] User can register with email + URI NetID + password
- [ ] URI NetID validation via URI LDAP directory
- [ ] Email verification (confirmation link)
- [ ] Password strength requirements (min 8 chars, 1 uppercase, 1 number, 1 special)
- [ ] Rate limiting on registration attempts (5 per IP per hour)

**Story Points**: 8  
**Sprint**: 1  
**Assigned To**: Backend Lead + 1 Backend Engineer  
**Dependencies**: None  

**Subtasks**:
- [ ] Design user registration API endpoint
- [ ] Integrate URI LDAP authentication
- [ ] Implement email verification workflow
- [ ] Set up SendGrid for email sending
- [ ] Write unit tests for validation logic
- [ ] Create database migration script

---

### User Story 1.1.2: OAuth Integration (Google SSO)
**As a** student  
**I want to** sign up with Google OAuth  
**So that** I don't have to remember another password

**Acceptance Criteria**:
- [ ] OAuth flow with Google (redirect to Google login)
- [ ] Auto-create user profile on first login
- [ ] Link existing account if email already in system
- [ ] Consent screen shows required permissions

**Story Points**: 5  
**Sprint**: 1  
**Assigned To**: Backend Engineer  

---

### User Story 1.1.3: JWT Authentication & Session Management
**As a** backend system  
**I want to** securely issue and validate JWTs  
**So that** I can maintain secure user sessions

**Acceptance Criteria**:
- [ ] JWT tokens issued on login (access + refresh tokens)
- [ ] Access token expires in 15 minutes
- [ ] Refresh token expires in 7 days
- [ ] Tokens stored in secure HTTP-only cookies
- [ ] Logout invalidates refresh tokens in Redis

**Story Points**: 5  
**Sprint**: 1  
**Assigned To**: Backend Engineer  

---

### User Story 1.1.4: User Profile Creation & Customization
**As a** new student  
**I want to** create and customize my Shepherd Profile  
**So that** I can express my URI personality

**Acceptance Criteria**:
- [ ] User can upload profile picture (PNG/JPG, max 5MB)
- [ ] User can write bio (max 500 chars)
- [ ] User can select display name (min 3 chars, alphanumeric + underscore)
- [ ] Profile picture stored in S3 + CloudFront URL
- [ ] Bio & custom fields stored in PostgreSQL
- [ ] API returns profile with avatar URL

**Story Points**: 5  
**Sprint**: 2  
**Assigned To**: Backend Engineer + Mobile Lead (iOS/Android UI)  

---

## Epic 1.2: Core Bleat Features

### User Story 1.2.1: Create & Post Bleats
**As a** student  
**I want to** post a Bleat (short message)  
**So that** I can share my thoughts with the campus

**Acceptance Criteria**:
- [ ] User can post up to 500 characters
- [ ] Bleat includes timestamp, author, uid
- [ ] Images attachable (up to 4 images per bleat)
- [ ] Images stored in S3, resized to 3 formats (thumb, med, full)
- [ ] Bleat persisted in PostgreSQL
- [ ] Event published to RabbitMQ (bleat.created event)
- [ ] API returns full bleat object with media URLs

**Story Points**: 8  
**Sprint**: 2  
**Assigned To**: Backend Engineer + Mobile Lead (UI)  
**API Endpoint**: `POST /api/v1/bleats`  

---

### User Story 1.2.2: Edit & Delete Bleats
**As a** author  
**I want to** edit or delete my Bleat  
**So that** I can fix mistakes or remove posts

**Acceptance Criteria**:
- [ ] Only author can edit/delete their bleat (or admins)
- [ ] Edit creates version history (soft delete pattern)
- [ ] Deleted bleats show "deleted by author" placeholder
- [ ] Timestamp shows "edited" tag if modified
- [ ] Edit event published to RabbitMQ
- [ ] Ramblasts & huffs preserved on edit
- [ ] Feed invalidation triggered in cache

**Story Points**: 5  
**Sprint**: 3  
**Assigned To**: Backend Engineer  

---

### User Story 1.2.3: Reply to Bleats (Threading)
**As a** student  
**I want to** reply to someone's Bleat  
**So that** I can join the conversation

**Acceptance Criteria**:
- [ ] User can reply with up to 500 characters
- [ ] Replies appear in threaded view under parent
- [ ] Reply author tagged with @original_poster
- [ ] Reply count incremented on parent bleat
- [ ] Notification sent to original author (Bell Ring)
- [ ] API supports nested replies (up to 3 levels)

**Story Points**: 8  
**Sprint**: 3  
**Assigned To**: Backend Engineer  
**API Endpoint**: `POST /api/v1/bleats/:id/replies`  

---

## Epic 1.3: Social Features (Huffs, Follows, RamBlasts)

### User Story 1.3.1: Huff a Bleat (Like Functionality)
**As a** student  
**I want to** Huff a Bleat to show appreciation  
**So that** I can engage with campus content

**Acceptance Criteria**:
- [ ] User can Huff a bleat (1 Huff per user per bleat)
- [ ] Huff count displayed on bleat
- [ ] Huff data stored in PostgreSQL (bleat_huffs table)
- [ ] Event published for push notifications
- [ ] User cannot Huff own bleat
- [ ] Toggle: Un-huff also works
- [ ] Huff count updates real-time via WebSocket

**Story Points**: 5  
**Sprint**: 2  
**Assigned To**: Backend Engineer + Mobile Engineer  
**API Endpoint**: `POST /api/v1/bleats/:id/huffs`  

---

### User Story 1.3.2: Follow/Unfollow Users
**As a** student  
**I want to** follow other students  
**So that** their Bleats appear in my Woolshed timeline

**Acceptance Criteria**:
- [ ] User can follow/unfollow other users
- [ ] Follow relationship stored in relationships table
- [ ] User cannot follow themselves (validation)
- [ ] Following count displayed on profile
- [ ] Follower list visible (can be private in future)
- [ ] Unfollow is soft-delete (keeps historical record)

**Story Points**: 5  
**Sprint**: 2  
**Assigned To**: Backend Engineer  
**API Endpoints**: 
- `POST /api/v1/relationships/:userId/follow`
- `DELETE /api/v1/relationships/:userId/follow`

---

### User Story 1.3.3: RamBlast (Retweet) Feature
**As a** student  
**I want to** RamBlast an amazing Bleat  
**So that** I can share it with my followers

**Acceptance Criteria**:
- [ ] User can RamBlast a bleat (reshare to followers)
- [ ] RamBlast count displayed on original bleat
- [ ] RamBlast creates pointer to original (not copy)
- [ ] User cannot RamBlast own bleat
- [ ] RamBlast appears in author's timeline
- [ ] Un-RamBlast reverses the action

**Story Points**: 5  
**Sprint**: 3  
**Assigned To**: Backend Engineer  
**API Endpoint**: `POST /api/v1/bleats/:id/ramblasts`  

---

## Epic 1.4: Feed Generation & Timeline (The Woolshed)

### User Story 1.4.1: Generate Home Timeline (Woolshed)
**As a** student opening the app  
**I want to** see Bleats from people I follow  
**So that** I stay updated on campus news

**Acceptance Criteria**:
- [ ] Woolshed timeline shows 50 bleats per page
- [ ] Ranking: Recency (24h decay) + engagement (huffs) + social proximity
- [ ] Pagination: Cursor-based (efficient for large datasets)
- [ ] Feed cached in Redis (5-min TTL)
- [ ] Cache invalidated on new bleat from following
- [ ] Response time: <500ms (p95)
- [ ] Infinite scroll: Load next 50 on reaching bottom

**Story Points**: 13  
**Sprint**: 4  
**Assigned To**: Backend Lead + Feed Service Engineer  
**API Endpoint**: `GET /api/v1/feed/woolshed?cursor=&limit=50`  

**Feed Ranking Algorithm**:
```
score = (base_weight * time_decay_24h) + 
        (huff_weight * huffs / 100) + 
        (social_proximity_bonus * is_from_close_friend) +
        (ramblast_bonus * ramblasts / 50)

where:
- time_decay_24h = exp(-age_hours / 24)
- base_weight = 1.0
- huff_weight = 0.5
- social_proximity_bonus = 0.3
- ramblast_bonus = 0.2
```

---

### User Story 1.4.2: Caching Strategy for Feed Performance
**As a** system  
**I want to** cache popular feeds  
**So that** latency stays <500ms even under load

**Acceptance Criteria**:
- [ ] Redis cache stores precomputed feeds
- [ ] Cache key: `feed:user:{userId}:woolshed`
- [ ] TTL: 5 minutes (invalidate on new content)
- [ ] Cache hit ratio target: 75%+
- [ ] Fallback: Query DB if cache miss
- [ ] Monitoring: Log cache hits/misses

**Story Points**: 5  
**Sprint**: 4  
**Assigned To**: Backend Engineer  

---

## Epic 1.5: Push Notifications & Bell Rings

### User Story 1.5.1: Send Push Notifications on Huff
**As a** author  
**I want to** receive a notification when someone Huffs my Bleat  
**So that** I feel engaged with the community

**Acceptance Criteria**:
- [ ] When user Huffs, event published to RabbitMQ
- [ ] Push Service consumes event, sends notification
- [ ] Notification: "User X Huffed your Bleat"
- [ ] Firebase Cloud Messaging (FCM) for Android
- [ ] Apple Push Notification service (APNS) for iOS
- [ ] Device tokens stored in user_devices table
- [ ] User can disable notifications in settings

**Story Points**: 8  
**Sprint**: 5  
**Assigned To**: Backend Engineer + Mobile Engineer (device token handling)  

---

### User Story 1.5.2: Notification Preferences & Settings
**As a** user  
**I want to** control what notifications I receive  
**So that** I'm not overwhelmed

**Acceptance Criteria**:
- [ ] Settings page: Toggle for Huff notifications
- [ ] Settings page: Toggle for Reply notifications
- [ ] Settings page: Toggle for Follow notifications
- [ ] Quiet hours: No notifications 11pm-8am
- [ ] Batch notifications: Collect & send daily digest
- [ ] Preferences stored in user_preferences table

**Story Points**: 5  
**Sprint**: 5  
**Assigned To**: Mobile Engineer  

---

## Epic 1.6: Search & Discovery (Ram Rush, Horns)

### User Story 1.6.1: Hashtag Support (#Horns)
**As a** student  
**I want to** use hashtags to categorize my Bleats  
**So that** others can discover related content

**Acceptance Criteria**:
- [ ] Bleats can include hashtags (#URILife, #QuadVibes)
- [ ] Hashtags extracted & normalized (lowercase, no spaces)
- [ ] Hashtag indexed in Elasticsearch
- [ ] Hashtag count tracked in horns table
- [ ] API endpoint to search by hashtag
- [ ] Returns all Bleats matching hashtag, sorted by date

**Story Points**: 8  
**Sprint**: 5  
**Assigned To**: Backend Engineer (Search Lead)  
**API Endpoint**: `GET /api/v1/search/horns/:tag`  

---

### User Story 1.6.2: Trending Calculation (Ram Rush)
**As a** curious student  
**I want to** see trending hashtags & topics  
**So that** I know what's hot on campus

**Acceptance Criteria**:
- [ ] Trending algorithm: frequency + recency (exponential decay)
- [ ] Calculate every 5 minutes via background job
- [ ] Top 10 trending hashtags displayed
- [ ] Weighted toward last 24 hours
- [ ] Boost coefficient for high-engagement bleats
- [ ] Elasticsearch query for trend calculation

**Story Points**: 8  
**Sprint**: 6  
**Assigned To**: Backend Engineer (Analytics)  
**API Endpoint**: `GET /api/v1/search/ram-rush`  

---

### User Story 1.6.3: Full-Text Search on Bleats
**As a** student  
**I want to** search for Bleats by keywords  
**So that** I can find relevant discussions

**Acceptance Criteria**:
- [ ] Elasticsearch indexes all Bleat content
- [ ] Search supports multiple keywords
- [ ] Results sorted by relevance (TF-IDF) + date
- [ ] Pagination: 20 results per page
- [ ] Response time: <200ms
- [ ] Filter options: By author, by date range

**Story Points**: 5  
**Sprint**: 6  
**Assigned To**: Backend Engineer (Search)  
**API Endpoint**: `GET /api/v1/search?q=keyword&filter=date_range`  

---

## Epic 1.7: Direct Messaging (Whispers)

### User Story 1.7.1: Send Direct Messages (Whispers)
**As a** student  
**I want to** send private messages to friends  
**So that** I can have 1-on-1 conversations

**Acceptance Criteria**:
- [ ] User can send message to another user (up to 1000 chars)
- [ ] Messages stored in whispers table
- [ ] Sender can see message immediately
- [ ] Recipient receives notification
- [ ] WebSocket support for real-time delivery
- [ ] Message appears in recipient's inbox

**Story Points**: 8  
**Sprint**: 6  
**Assigned To**: Backend Engineer (Messaging) + Mobile Engineer  
**API Endpoint**: `POST /api/v1/messaging/whispers`  

---

### User Story 1.7.2: Message History & Conversation Threading
**As a** user  
**I want to** see my full conversation history with someone  
**So that** I can follow the thread

**Acceptance Criteria**:
- [ ] Messages grouped by conversation partner
- [ ] Sorted by date (oldest to newest)
- [ ] Pagination for long conversations
- [ ] Read receipts: Show when message was read
- [ ] Mark as read: Update read_at timestamp
- [ ] Delete option: Hide message from own view

**Story Points**: 5  
**Sprint**: 7  
**Assigned To**: Backend Engineer (Messaging)  
**API Endpoint**: `GET /api/v1/messaging/whispers/conversations/:userId`  

---

## Epic 1.8: Mobile App (iOS & Android)

### User Story 1.8.1: iOS App - Core Features
**As a** iOS user  
**I want to** use a native iOS app  
**So that** I have optimal UX on my iPhone

**Acceptance Criteria**:
- [ ] Swift + SwiftUI implementation
- [ ] Authentication screen (login/register)
- [ ] Woolshed timeline (scrollable feed)
- [ ] Create Bleat sheet
- [ ] Profile screen
- [ ] Navigation: Tab bar (Home, Search, Messages, Profile)
- [ ] Push notification integration (APNS)
- [ ] Offline support: Cache recent bleats

**Story Points**: 21  
**Sprint**: 4-8  
**Assigned To**: Mobile Lead + 1 iOS Engineer  

---

### User Story 1.8.2: Android App - Core Features
**As a** Android user  
**I want to** use a native Android app  
**So that** I have optimal UX on my Android device

**Acceptance Criteria**:
- [ ] Kotlin + Jetpack Compose implementation
- [ ] Feature parity with iOS app
- [ ] Firebase Cloud Messaging (FCM) integration
- [ ] Material Design 3 UI
- [ ] Dark mode support

**Story Points**: 21  
**Sprint**: 4-8  
**Assigned To**: 1 Android Engineer  

---

## Epic 1.9: Admin Dashboard & Moderation

### User Story 1.9.1: Admin Moderation Dashboard
**As an** admin  
**I want to** review and moderate content  
**So that** the platform stays safe and inclusive

**Acceptance Criteria**:
- [ ] React admin dashboard (web-based)
- [ ] View reported Bleats
- [ ] Delete abusive content
- [ ] Ban/suspend users
- [ ] View user metrics
- [ ] Audit log of all moderation actions

**Story Points**: 13  
**Sprint**: 7-8  
**Assigned To**: Backend Engineer + Frontend Engineer  

---

# PHASE 1 SPRINT BREAKDOWN

## Sprint 1 (Week 1-2): Foundation & Auth
**Goals**: Auth system working, basic API scaffolding

| Story ID | Title | Points | Assigned |
|----------|-------|--------|----------|
| 1.1.1 | User Registration (URI NetID) | 8 | Backend Lead |
| 1.1.2 | OAuth Integration (Google) | 5 | Backend Eng 1 |
| 1.1.3 | JWT & Session Management | 5 | Backend Eng 1 |
| 1.1.4 (partial) | Profile Creation Setup | 3 | Backend Lead |
| **TOTAL** | | **21 points** | |

**Sprint Goals**:
- [ ] User registration flow tested end-to-end
- [ ] 3 auth integration tests passing
- [ ] Database migrations for users/sessions running
- [ ] API server deployed to staging

---

## Sprint 2 (Week 3-4): Bleats & Social Basics
**Goals**: Create & like bleats, follow functionality

| Story ID | Title | Points | Assigned |
|----------|-------|--------|----------|
| 1.2.1 | Create Bleats with Media | 8 | Backend Eng 1 |
| 1.1.4 (complete) | Profile Customization | 5 | Backend Eng 2 + Mobile Lead |
| 1.3.1 | Huff Functionality | 5 | Backend Eng 2 + Mobile Eng 1 |
| 1.3.2 | Follow/Unfollow Users | 5 | Backend Eng 2 |
| Mobile UI | Timeline Component | 8 | Mobile Lead + Mobile Eng 1 |
| **TOTAL** | | **31 points** | |

---

## Sprint 3 (Week 5-6): Advanced Bleats & Feed
**Goals**: Threading, RamBlasts, feed ranking algorithm

| Story ID | Title | Points | Assigned |
|----------|-------|--------|----------|
| 1.2.2 | Edit/Delete Bleats | 5 | Backend Eng 1 |
| 1.2.3 | Reply to Bleats (Threading) | 8 | Backend Eng 1 |
| 1.3.3 | RamBlast Functionality | 5 | Backend Eng 2 |
| 1.4.1 (partial) | Woolshed Feed Gen | 8 | Backend Lead |
| **TOTAL** | | **26 points** | |

---

## Sprint 4 (Week 7-8): Feed Performance & Mobile
**Goals**: Cached feeds, iOS/Android milestone

| Story ID | Title | Points | Assigned |
|----------|-------|--------|----------|
| 1.4.1 (complete) | Woolshed Feed Caching | 8 | Backend Eng 2 |
| 1.4.2 | Redis Caching Strategy | 5 | DevOps Eng |
| 1.8.1 (partial) | iOS App Setup | 13 | Mobile Lead + iOS Eng |
| 1.8.2 (partial) | Android App Setup | 13 | Android Eng |
| **TOTAL** | | **39 points** | |

---

## Sprint 5 (Week 9-10): Notifications & Mobile Progress
**Goals**: Push notifications working, mobile UIs for Huffs/Follow

| Story ID | Title | Points | Assigned |
|----------|-------|--------|----------|
| 1.5.1 | Push Notifications (Huffs) | 8 | Backend Eng 1 + Mobile Eng |
| 1.5.2 | Notification Settings | 5 | Mobile Eng 1 |
| 1.6.1 | Hashtag Support (#Horns) | 8 | Backend Eng 2 |
| Mobile | iOS Social Features UI | 8 | Mobile Lead |
| Mobile | Android Social Features UI | 8 | Android Eng |
| **TOTAL** | | **37 points** | |

---

## Sprint 6 (Week 11-12): Search & Messaging
**Goals**: Trends, search, begin direct messaging

| Story ID | Title | Points | Assigned |
|----------|-------|--------|----------|
| 1.6.2 | Trending Calculation (Ram Rush) | 8 | Backend Eng 2 |
| 1.6.3 | Full-Text Search | 5 | Backend Eng 1 |
| 1.7.1 | Direct Messaging (Whispers) | 8 | Backend Eng 1 + Mobile Eng |
| **TOTAL** | | **21 points** | |

---

## Sprint 7 (Week 13-14): Messaging Complete & Admin
**Goals**: Messaging finished, admin dashboard foundation

| Story ID | Title | Points | Assigned |
|----------|-------|--------|----------|
| 1.7.2 | Message History & Threading | 5 | Backend Eng 2 |
| 1.9.1 (partial) | Admin Dashboard Setup | 8 | Backend Lead + Frontend Eng |
| Mobile | Messaging UI (iOS/Android) | 13 | Mobile Lead + Mobile Eng |
| **TOTAL** | | **26 points** | |

---

## Sprint 8 (Week 15-16): Final MVP & Testing
**Goals**: Bug fixes, performance optimization, URI launch ready

| Story ID | Title | Points | Assigned |
|----------|-------|--------|----------|
| 1.9.1 (complete) | Admin Dashboard Complete | 8 | Backend Lead + Frontend Eng |
| QA | End-to-end testing & bug fixes | 13 | Entire team |
| DevOps | Production deployment pipeline | 8 | DevOps Eng |
| Performance | Load testing & optimization | 8 | Backend Lead |
| **TOTAL** | | **37 points** | |

**MVP Launch Readiness Checklist**:
- [ ] All critical user stories completed
- [ ] iOS app on TestFlight
- [ ] Android app on Google Play beta
- [ ] 99.5% API uptime SLA met
- [ ] <500ms feed latency (p95)
- [ ] Zero-downtime deployment process working
- [ ] Monitoring & alerting configured
- [ ] Incident response playbook created

---

# PHASE 2: SCALE (Sprints 9-18) - High Level

**Goals**: Multi-campus support, performance optimization, revenue features

## Epic 2.1: Multi-Campus Support
- [ ] Separate campus-scoped timelines
- [ ] Inter-campus discovery (find friends at other schools)
- [ ] Regional trending (Campus-specific Ram Rush)

## Epic 2.2: Performance at Scale
- [ ] Database sharding by user/bleat ID
- [ ] ElasticSearch cluster for search
- [ ] CDN optimization for media
- [ ] Load testing to 100K DAU

## Epic 2.3: Monetization Features
- [ ] Premium Shepherd Tier ($4.99/mo)
- [ ] Huff (heart) effects animations 
- [ ] Scheduled Bleats
- [ ] Analytics dashboard for users

## Epic 2.4: Advanced Social Features
- [ ] Shepherd Shields (verification badges)
- [ ] Blocking & muting
- [ ] Saved/favorites collections
- [ ] Share Bleats externally (Twitter/Instagram)

---

# PHASE 3: MONETIZATION & SERIES A (Sprints 19-36)

**Goals**: Revenue optimization, premium features, international expansion

## Epic 3.1: Premium Features
- [ ] Premium Shepherd tier with advanced customization
- [ ] Exclusive emoji packs & themes
- [ ] Early access to new features
- [ ] No Ads (when we add ad-supported tier)

## Epic 3.2: Partnerships & Sponsorships
- [ ] Campus partnership integrations
- [ ] Sponsored Bleats (paid promotions)
- [ ] Branded content creator program

## Epic 3.3: AI/ML Features
- [ ] Smart feed ranking (ML model)
- [ ] Content recommendations
- [ ] Spam/abuse auto-detection
- [ ] Trending prediction

---

# TESTING & QA STRATEGY

## Test Coverage Matrix

### Unit Tests (Target: 80%+ line coverage)

| Service | Tests | Status |
|---------|-------|--------|
| User Service | Auth, registration, profile | 85%+ |
| Bleat Service | CRUD, validation, media | 80%+ |
| Feed Service | Ranking algorithm, caching | 85%+ |
| Social Service | Follow, huff, ramblast logic | 80%+ |
| Search Service | Elasticsearch queries, trends | 75%+ |

**Tool**: Jest + Supertest (Node.js testing framework)

---

### Integration Tests (Priority: Critical Paths)

| Test | Scenario | Frequency |
|------|----------|-----------|
| Auth Flow | Register → Login → Create Bleat | Every commit |
| Feed Generation | Follow user → Post bleat → See in feed | Every commit |
| Notification Pipeline | Post bleat → Huff → Push notification | Daily |
| Search & Trending | Post bleats → Hashtag indexed → Trending | Daily |

**Tool**: Postman/Newman for API testing

---

### E2E Tests (Mobile & Web)

| Platform | Test Cases | Tool |
|----------|-----------|------|
| iOS | Login, timeline scroll, create bleat, huff | XCUITest |
| Android | Login, timeline scroll, create bleat, huff | Espresso |
| Web (Admin) | Login, approve content, ban user | Cypress |

**Run Schedule**: Every PR merge, nightly full run

---

### Load & Performance Tests

| Scenario | Target | Tool |
|----------|--------|------|
| Feed latency (50 users) | <200ms p95 | K6 load test |
| Feed latency (5K users) | <500ms p95 | K6 load test |
| Concurrent API calls (10K) | 99.9% success | Locust |
| Search latency (1M bleats) | <100ms | Elasticsearch benchmarks |

**Schedule**: Before each phase completion, weekly in production

---

### Security Testing

| Test | Type | Frequency |
|------|------|-----------|
| SQL injection | OWASP scanning | Monthly |
| XSS vulnerabilities | OWASP scanning | Monthly |
| Authentication bypass | Penetration testing | Quarterly |
| Rate limiting | API abuse tests | Monthly |

**Tool**: OWASP ZAP, Manual penetration testing

---

### QA Test Backlog (Sprints 1-8)

#### Critical Path Tests (Must Pass MVP Launch)

1. **User Registration**
   - [ ] Register with valid URI NetID
   - [ ] Register with invalid NetID (should fail)
   - [ ] Register with duplicate email (should fail)
   - [ ] Email verification link works

2. **Login & Authentication**
   - [ ] Login with correct credentials
   - [ ] Login with wrong password (should fail)
   - [ ] JWT token issued correctly
   - [ ] Expired token returns 401

3. **Create & Post Bleat**
   - [ ] Post bleat with text only
   - [ ] Post bleat with image attachment
   - [ ] Post bleat > 500 chars (should fail)
   - [ ] Bleat appears in own profile

4. **Feed (Woolshed)**
   - [ ] Follow user A, see their bleats
   - [ ] Follow user B, see both A & B bleats
   - [ ] Unfollow user A, don't see their bleats
   - [ ] Feed loads in <500ms

5. **Social Features**
   - [ ] Huff another user's bleat
   - [ ] Huff count increments
   - [ ] Cannot huff same bleat twice (toggle works)
   - [ ] RamBlast reshares bleat to followers

6. **Notifications**
   - [ ] Receive notification when someone huffs your bleat
   - [ ] Notification appears in time (< 5 seconds)
   - [ ] Click notification opens the bleat

7. **Search**
   - [ ] Search for hashtag (#URILife)
   - [ ] Returns bleats with that hashtag
   - [ ] Ram Rush trending shows top hashtags

8. **Direct Messaging**
   - [ ] Send message to another user
   - [ ] Message recipient receives it (< 2 sec)
   - [ ] Conversation history visible

9. **Mobile (iOS/Android)**
   - [ ] App authenticates user
   - [ ] Timeline displays bleats
   - [ ] Can create bleat from app
   - [ ] Push notifications work on device

10. **Admin Dashboard**
    - [ ] View flagged content
    - [ ] Delete bleat
    - [ ] Ban user (hides all their bleats)

---

### Sprint Acceptance Criteria (QA Gate)

**Code Quality**:
- [ ] All unit tests pass (80%+ coverage)
- [ ] SonarQube score > 80
- [ ] No critical security vulnerabilities
- [ ] No deprecated API calls

**Performance**:
- [ ] API latency p95 < 500ms
- [ ] Load tests pass (5K concurrent users)
- [ ] Database queries optimized (< 100ms)

**Functionality**:
- [ ] All acceptance criteria met
- [ ] No critical bugs
- [ ] All integration tests pass
- [ ] E2E tests pass

---

# TEAM ROLES & RESPONSIBILITIES

## Sprint Roles Assignment

### Scrum Master (Rotating Weekly)
- Facilitate daily standup
- Remove blockers
- Track sprint velocity
- Manage backlog refinement

### Product Owner
- Prioritize backlog
- Define acceptance criteria
- Stakeholder communication
- Launch day ownership

### Tech Lead (Backend, Mobile)
- Architecture decisions
- Code review leadership
- Performance investigations
- Mentor junior engineers

### DevOps Lead
- Infrastructure management
- CI/CD pipeline
- Monitoring & alerting
- Database management

---

# SPRINT METRICS & SUCCESS KPIs

### Team Velocity
- **Target**: 25-35 story points per sprint
- **Burndown**: Track daily progress
- **Retrospective**: Improve velocity each sprint

### Code Quality
- **Test Coverage**: Minimum 80%
- **Code Review**: 2 reviewers, max 24h turnaround
- **Bugs/Sprint**: <2 critical bugs per sprint

### Deployment Frequency
- **MVP Phase**: 1-2 deployments per sprint
- **Stability**: 0 production rollbacks
- **Lead Time**: <1 hour from merge to production

---

# GO-LIVE CHECKLIST (Sprint 8)

### Infrastructure
- [ ] AWS multi-AZ setup
- [ ] Database backups automated
- [ ] Monitoring & alerting live
- [ ] Incident response plan documented
- [ ] On-call rotation established

### Application
- [ ] iOS App on TestFlight (100+ testers)
- [ ] Android App on Play Store beta
- [ ] Web admin dashboard deployed
- [ ] All APIs rate-limited
- [ ] Security headers configured

### Data & Compliance
- [ ] Privacy policy published
- [ ] Terms of Service published
- [ ] FERPA compliance checklist completed
- [ ] Data retention policy active

### Launch
- [ ] Press release ready
- [ ] Ambassador program enrolled (50 students)
- [ ] Campus partnerships confirmed
- [ ] PR outbound to student newspapers
- [ ] Launch event planned (February 2026)

---

**Next Steps**: Execute Sprint 1 with team kickoff + architectural deep dive sessions.

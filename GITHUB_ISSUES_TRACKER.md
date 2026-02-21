# GitHub Issues Tracker

This file documents all issues created for RAMZEE development across all phases.

## Sprint 1: Foundation & Auth (Week 1-2)

### Issue #1: User Registration with URI NetID [8pts]
- **Epic**: Authentication & User Onboarding
- **Type**: User Story
- **Status**: Ready for Development
- **Milestone**: Sprint 1
- **Labels**: `backend`, `auth`, `priority:high`

As a URI student, I want to sign up using my URI NetID so that I have instant campus verification.

**Acceptance Criteria**:
- [ ] User can register with email + URI NetID + password
- [ ] URI NetID validation via URI LDAP directory
- [ ] Email verification (confirmation link)
- [ ] Password strength requirements (min 8 chars, 1 uppercase, 1 number, 1 special)
- [ ] Rate limiting on registration attempts (5 per IP per hour)

**Tasks**:
- [ ] Design user registration API endpoint
- [ ] Integrate URI LDAP authentication
- [ ] Implement email verification workflow
- [ ] Set up SendGrid for email sending
- [ ] Write unit tests for validation logic
- [ ] Create database migration script

**Assigned To**: Backend Lead
**Depends On**: None

---

### Issue #2: OAuth Integration (Google SSO) [5pts]
- **Epic**: Authentication & User Onboarding
- **Type**: User Story
- **Status**: Ready for Development
- **Milestone**: Sprint 1
- **Labels**: `backend`, `auth`, `oauth`, `priority:high`

As a student, I want to sign up with Google OAuth so that I don't have to remember another password.

**Acceptance Criteria**:
- [ ] OAuth flow with Google (redirect to Google login)
- [ ] Auto-create user profile on first login
- [ ] Link existing account if email already in system
- [ ] Consent screen shows required permissions

**Assigned To**: Backend Engineer 1
**Depends On**: Issue #1

---

### Issue #3: JWT Authentication & Session Management [5pts]
- **Epic**: Authentication & User Onboarding
- **Type**: User Story
- **Status**: Ready for Development
- **Milestone**: Sprint 1
- **Labels**: `backend`, `auth`, `security`, `priority:high`

As a backend system, I want to securely issue and validate JWTs so that I can maintain secure user sessions.

**Acceptance Criteria**:
- [ ] JWT tokens issued on login (access + refresh tokens)
- [ ] Access token expires in 15 minutes
- [ ] Refresh token expires in 7 days
- [ ] Tokens stored in secure HTTP-only cookies
- [ ] Logout invalidates refresh tokens in Redis

**Assigned To**: Backend Engineer 1
**Depends On**: Issue #1

---

### Issue #4: User Profile Creation & Customization [5pts]
- **Epic**: Authentication & User Onboarding
- **Type**: User Story
- **Status**: Ready for Development
- **Milestone**: Sprint 2
- **Labels**: `backend`, `mobile`, `profile`, `priority:high`

As a new student, I want to create and customize my Shepherd Profile so that I can express my URI personality.

**Acceptance Criteria**:
- [ ] User can upload profile picture (PNG/JPG, max 5MB)
- [ ] User can write bio (max 500 chars)
- [ ] User can select display name (min 3 chars, alphanumeric + underscore)
- [ ] Profile picture stored in S3 + CloudFront URL
- [ ] Bio & custom fields stored in PostgreSQL
- [ ] API returns profile with avatar URL

**Assigned To**: Backend Engineer 2 + Mobile Lead
**Depends On**: Issue #1

---

## Sprint 2: Bleats & Social Basics (Week 3-4)

### Issue #5: Create & Post Bleats [8pts]
- **Epic**: Core Bleat Features
- **Type**: User Story
- **Status**: Ready for Development
- **Milestone**: Sprint 2
- **Labels**: `backend`, `mobile`, `bleat`, `priority:high`

As a student, I want to post a Bleat (short message) so that I can share my thoughts with the campus.

**Acceptance Criteria**:
- [ ] User can post up to 500 characters
- [ ] Bleat includes timestamp, author, uid
- [ ] Images attachable (up to 4 images per bleat)
- [ ] Images stored in S3, resized to 3 formats (thumb, med, full)
- [ ] Bleat persisted in PostgreSQL
- [ ] Event published to RabbitMQ (bleat.created event)
- [ ] API returns full bleat object with media URLs

**Endpoint**: `POST /api/v1/bleats`
**Assigned To**: Backend Engineer 2 + Mobile Lead
**Depends On**: Issue #4

---

### Issue #6: Huff a Bleat (Like Functionality) [5pts]
- **Epic**: Social Features
- **Type**: User Story
- **Status**: Ready for Development
- **Milestone**: Sprint 2
- **Labels**: `backend`, `mobile`, `social`, `priority:high`

As a student, I want to Huff a Bleat to show appreciation so that I can engage with campus content.

**Acceptance Criteria**:
- [ ] User can Huff a bleat (1 Huff per user per bleat)
- [ ] Huff count displayed on bleat
- [ ] Huff data stored in PostgreSQL (bleat_huffs table)
- [ ] Event published for push notifications
- [ ] User cannot Huff own bleat
- [ ] Toggle: Un-huff also works
- [ ] Huff count updates real-time via WebSocket

**Endpoint**: `POST /api/v1/bleats/:id/huffs`
**Assigned To**: Backend Engineer 2 + Mobile Engineer 1
**Depends On**: Issue #5

---

### Issue #7: Follow/Unfollow Users [5pts]
- **Epic**: Social Features
- **Type**: User Story
- **Status**: Ready for Development
- **Milestone**: Sprint 2
- **Labels**: `backend`, `mobile`, `social`, `priority:high`

As a student, I want to follow other students so that their Bleats appear in my Woolshed timeline.

**Acceptance Criteria**:
- [ ] User can follow/unfollow other users
- [ ] Follow relationship stored in relationships table
- [ ] User cannot follow themselves (validation)
- [ ] Following count displayed on profile
- [ ] Follower list visible (can be private in future)
- [ ] Unfollow is soft-delete (keeps historical record)

**Endpoints**: 
- `POST /api/v1/relationships/:userId/follow`
- `DELETE /api/v1/relationships/:userId/follow`

**Assigned To**: Backend Engineer 2
**Depends On**: Issue #1

---

### Issue #8: Mobile Timeline UI Component [8pts]
- **Epic**: Mobile App - Core Features
- **Type**: Technical Task
- **Status**: Ready for Development
- **Milestone**: Sprint 2
- **Labels**: `mobile`, `ios`, `android`, `ui`

Implement reusable timeline/feed component for displaying bleats in iOS and Android.

**Tasks**:
- [ ] Create iOS SwiftUI list component
- [ ] Create Android Jetpack Compose list component
- [ ] Add infinite scroll/pagination
- [ ] Add pull-to-refresh functionality
- [ ] Add loading/empty states

**Assigned To**: Mobile Lead + Mobile Engineer 1
**Depends On**: Issue #5

---

## Sprint 3: Advanced Bleats & Feed (Week 5-6)

### Issue #9: Edit/Delete Bleats [5pts]
- **Epic**: Core Bleat Features
- **Type**: User Story
- **Status**: Ready for Development
- **Milestone**: Sprint 3
- **Labels**: `backend`, `mobile`, `bleat`

As an author, I want to edit or delete my Bleat so that I can fix mistakes or remove posts.

**Acceptance Criteria**:
- [ ] Only author can edit/delete their bleat (or admins)
- [ ] Edit creates version history (soft delete pattern)
- [ ] Deleted bleats show "deleted by author" placeholder
- [ ] Timestamp shows "edited" tag if modified
- [ ] Edit event published to RabbitMQ
- [ ] Ramblasts & huffs preserved on edit
- [ ] Feed invalidation triggered in cache

**Endpoints**:
- `PATCH /api/v1/bleats/:id`
- `DELETE /api/v1/bleats/:id`

**Assigned To**: Backend Engineer 1
**Depends On**: Issue #5

---

### Issue #10: Reply to Bleats (Threading) [8pts]
- **Epic**: Core Bleat Features
- **Type**: User Story
- **Status**: Ready for Development
- **Milestone**: Sprint 3
- **Labels**: `backend`, `mobile`, `bleat`, `threading`

As a student, I want to reply to someone's Bleat so that I can join the conversation.

**Acceptance Criteria**:
- [ ] User can reply with up to 500 characters
- [ ] Replies appear in threaded view under parent
- [ ] Reply author tagged with @original_poster
- [ ] Reply count incremented on parent bleat
- [ ] Notification sent to original author (Bell Ring)
- [ ] API supports nested replies (up to 3 levels)

**Endpoint**: `POST /api/v1/bleats/:id/replies`
**Assigned To**: Backend Engineer 1
**Depends On**: Issue #5

---

### Issue #11: RamBlast (Retweet) Feature [5pts]
- **Epic**: Social Features
- **Type**: User Story
- **Status**: Ready for Development
- **Milestone**: Sprint 3
- **Labels**: `backend`, `mobile`, `social`

As a student, I want to RamBlast an amazing Bleat so that I can share it with my followers.

**Acceptance Criteria**:
- [ ] User can RamBlast a bleat (reshare to followers)
- [ ] RamBlast count displayed on original bleat
- [ ] RamBlast creates pointer to original (not copy)
- [ ] User cannot RamBlast own bleat
- [ ] RamBlast appears in author's timeline
- [ ] Un-RamBlast reverses the action

**Endpoint**: `POST /api/v1/bleats/:id/ramblasts`
**Assigned To**: Backend Engineer 2
**Depends On**: Issue #5

---

## Sprint 4: Feed Performance & Mobile (Week 7-8)

### Issue #12: Woolshed Feed Generation [13pts]
- **Epic**: Feed Generation & Timeline
- **Type**: User Story
- **Status**: Ready for Development
- **Milestone**: Sprint 4
- **Labels**: `backend`, `feed`, `algorithm`, `priority:high`

As a student opening the app, I want to see Bleats from people I follow so that I stay updated on campus news.

**Acceptance Criteria**:
- [ ] Woolshed timeline shows 50 bleats per page
- [ ] Ranking: Recency (24h decay) + engagement (huffs) + social proximity
- [ ] Pagination: Cursor-based (efficient for large datasets)
- [ ] Feed cached in Redis (5-min TTL)
- [ ] Cache invalidated on new bleat from following
- [ ] Response time: <500ms (p95)
- [ ] Infinite scroll: Load next 50 on reaching bottom

**Endpoint**: `GET /api/v1/feed/woolshed?cursor=&limit=50`
**Assigned To**: Backend Lead + Backend Engineer 3 (Feed Service)
**Depends On**: Issue #5, #6, #7

---

### Issue #13: Redis Caching Strategy [5pts]
- **Epic**: Feed Generation & Timeline
- **Type**: Technical Task
- **Status**: Ready for Development
- **Milestone**: Sprint 4
- **Labels**: `backend`, `cache`, `performance`

Implement comprehensive Redis caching strategy for feeds and frequently accessed data.

**Acceptance Criteria**:
- [ ] Redis cache stores precomputed feeds
- [ ] Cache key: `feed:user:{userId}:woolshed`
- [ ] TTL: 5 minutes (invalidate on new content)
- [ ] Cache hit ratio target: 75%+
- [ ] Fallback: Query DB if cache miss
- [ ] Monitoring: Log cache hits/misses

**Assigned To**: Backend Engineer 2
**Depends On**: Issue #12

---

### Issue #14: iOS App Core Setup [13pts]
- **Epic**: Mobile App - iOS
- **Type**: Technical Task
- **Status**: Ready for Development
- **Milestone**: Sprints 4-8
- **Labels**: `mobile`, `ios`, `priority:high`

Set up iOS native app architecture with Swift + SwiftUI.

**Tasks**:
- [ ] Create Xcode project with Swift 5.9+
- [ ] Set up project structure (AppDelegate, SceneDelegate)
- [ ] Implement navigation stack (TabBar, Navigation)
- [ ] Set up networking layer (URLSession wrapper)
- [ ] Configure CocoaPods/SPM dependencies
- [ ] Implement keychain for secure token storage

**Assigned To**: Mobile Lead + iOS Engineer
**Depends On**: Issue #1 (Backend auth ready)

---

### Issue #15: Android App Core Setup [13pts]
- **Epic**: Mobile App - Android
- **Type**: Technical Task
- **Status**: Ready for Development
- **Milestone**: Sprints 4-8
- **Labels**: `mobile`, `android`, `priority:high`

Set up Android native app architecture with Kotlin + Jetpack Compose.

**Tasks**:
- [ ] Create Android Studio project with Kotlin
- [ ] Set up Jetpack Compose for UI
- [ ] Implement navigation (Compose Navigation)
- [ ] Set up networking layer (Retrofit + OkHttp)
- [ ] Configure Gradle dependencies
- [ ] Implement EncryptedSharedPreferences for secure storage

**Assigned To**: Android Engineer
**Depends On**: Issue #1 (Backend auth ready)

---

## Sprint 5: Notifications & Mobile Progress (Week 9-10)

### Issue #16: Push Notifications on Huff [8pts]
- **Epic**: Push Notifications & Bell Rings
- **Type**: User Story
- **Status**: Ready for Development
- **Milestone**: Sprint 5
- **Labels**: `backend`, `mobile`, `notifications`, `priority:high`

As an author, I want to receive a notification when someone Huffs my Bleat so that I feel engaged with the community.

**Acceptance Criteria**:
- [ ] When user Huffs, event published to RabbitMQ
- [ ] Push Service consumes event, sends notification
- [ ] Notification: "User X Huffed your Bleat"
- [ ] Firebase Cloud Messaging (FCM) for Android
- [ ] Apple Push Notification service (APNS) for iOS
- [ ] Device tokens stored in user_devices table
- [ ] User can disable notifications in settings

**Assigned To**: Backend Engineer 1 + Mobile Engineer
**Depends On**: Issue #6

---

### Issue #17: Hashtag Support (#Horns) [8pts]
- **Epic**: Search & Discovery (Ram Rush, Horns)
- **Type**: User Story
- **Status**: Ready for Development
- **Milestone**: Sprint 5
- **Labels**: `backend`, `search`, `elasticsearch`

As a student, I want to use hashtags to categorize my Bleats so that others can discover related content.

**Acceptance Criteria**:
- [ ] Bleats can include hashtags (#URILife, #QuadVibes)
- [ ] Hashtags extracted & normalized (lowercase, no spaces)
- [ ] Hashtag indexed in Elasticsearch
- [ ] Hashtag count tracked in horns table
- [ ] API endpoint to search by hashtag
- [ ] Returns all Bleats matching hashtag, sorted by date

**Endpoint**: `GET /api/v1/search/horns/:tag`
**Assigned To**: Backend Engineer 2 (Search Lead)
**Depends On**: Issue #5, Elasticsearch setup

---

## Sprint 6: Search & Messaging (Week 11-12)

### Issue #18: Trending Calculation (Ram Rush) [8pts]
- **Epic**: Search & Discovery
- **Type**: User Story
- **Status**: Ready for Development
- **Milestone**: Sprint 6
- **Labels**: `backend`, `search`, `trending`, `analytics`

As a curious student, I want to see trending hashtags & topics so that I know what's hot on campus.

**Acceptance Criteria**:
- [ ] Trending algorithm: frequency + recency (exponential decay)
- [ ] Calculate every 5 minutes via background job
- [ ] Top 10 trending hashtags displayed
- [ ] Weighted toward last 24 hours
- [ ] Boost coefficient for high-engagement bleats
- [ ] Elasticsearch query for trend calculation

**Endpoint**: `GET /api/v1/search/ram-rush`
**Assigned To**: Backend Engineer 2 (Analytics)
**Depends On**: Issue #17

---

### Issue #19: Full-Text Search on Bleats [5pts]
- **Epic**: Search & Discovery
- **Type**: User Story
- **Status**: Ready for Development
- **Milestone**: Sprint 6
- **Labels**: `backend`, `search`, `elasticsearch`

As a student, I want to search for Bleats by keywords so that I can find relevant discussions.

**Acceptance Criteria**:
- [ ] Elasticsearch indexes all Bleat content
- [ ] Search supports multiple keywords
- [ ] Results sorted by relevance (TF-IDF) + date
- [ ] Pagination: 20 results per page
- [ ] Response time: <200ms
- [ ] Filter options: By author, by date range

**Endpoint**: `GET /api/v1/search?q=keyword&filter=date_range`
**Assigned To**: Backend Engineer 1 (Search)
**Depends On**: Elasticsearch setup

---

### Issue #20: Send Direct Messages (Whispers) [8pts]
- **Epic**: Direct Messaging (Whispers)
- **Type**: User Story
- **Status**: Ready for Development
- **Milestone**: Sprint 6
- **Labels**: `backend`, `mobile`, `messaging`, `websocket`

As a student, I want to send private messages to friends so that I can have 1-on-1 conversations.

**Acceptance Criteria**:
- [ ] User can send message to another user (up to 1000 chars)
- [ ] Messages stored in whispers table
- [ ] Sender can see message immediately
- [ ] Recipient receives notification
- [ ] WebSocket support for real-time delivery
- [ ] Message appears in recipient's inbox

**Endpoint**: `POST /api/v1/messaging/whispers`
**Assigned To**: Backend Engineer 1 (Messaging) + Mobile Engineer
**Depends On**: Issue #1

---

## Sprint 7: Messaging & Admin (Week 13-14)

### Issue #21: Message History & Threading [5pts]
- **Epic**: Direct Messaging (Whispers)
- **Type**: User Story
- **Status**: Ready for Development
- **Milestone**: Sprint 7
- **Labels**: `backend`, `mobile`, `messaging`

As a user, I want to see my full conversation history with someone so that I can follow the thread.

**Acceptance Criteria**:
- [ ] Messages grouped by conversation partner
- [ ] Sorted by date (oldest to newest)
- [ ] Pagination for long conversations
- [ ] Read receipts: Show when message was read
- [ ] Mark as read: Update read_at timestamp
- [ ] Delete option: Hide message from own view

**Endpoint**: `GET /api/v1/messaging/whispers/conversations/:userId`
**Assigned To**: Backend Engineer 2 (Messaging)
**Depends On**: Issue #20

---

### Issue #22: Admin Moderation Dashboard [8pts]
- **Epic**: Admin Dashboard & Moderation
- **Type**: User Story
- **Status**: Ready for Development
- **Milestone**: Sprints 7-8
- **Labels**: `frontend`, `admin`, `moderation`, `react`

As an admin, I want to review and moderate content so that the platform stays safe and inclusive.

**Acceptance Criteria**:
- [ ] React admin dashboard (web-based)
- [ ] View reported Bleats
- [ ] Delete abusive content
- [ ] Ban/suspend users
- [ ] View user metrics
- [ ] Audit log of all moderation actions

**Assigned To**: Backend Lead + Frontend Engineer
**Depends On**: User/Admin authentication

---

## Sprint 8: Final MVP & Testing (Week 15-16)

### Issue #23: End-to-End Testing & Bug Fixes [13pts]
- **Epic**: Testing & QA
- **Type**: Technical Task
- **Status**: Ready for Development
- **Milestone**: Sprint 8
- **Labels**: `qa`, `testing`, `priority:high`

Comprehensive E2E testing and bug fixing for MVP launch.

**Tasks**:
- [ ] Run all integration tests
- [ ] Create E2E test suite
- [ ] Verify mobile app flows
- [ ] Load testing (5K concurrent users)
- [ ] Bug triage and fixes
- [ ] Performance optimization

**Assigned To**: Entire team
**Depends On**: All previous issues

---

### Issue #24: Production Deployment Pipeline [8pts]
- **Epic**: DevOps & Infrastructure
- **Type**: Technical Task
- **Status**: Ready for Development
- **Milestone**: Sprint 8
- **Labels**: `devops`, `infrastructure`, `kubernetes`

Set up zero-downtime production deployment pipeline.

**Tasks**:
- [ ] Configure Kubernetes manifests
- [ ] Set up ECS/ECR registry
- [ ] Implement blue-green deployment
- [ ] Configure rollback strategy
- [ ] Set up monitoring & alerting
- [ ] Document runbooks

**Assigned To**: DevOps Engineer
**Depends On**: All backend/infrastructure issues

---

## Summary

**Total Sprint 1 Points**: 21  
**Total Sprint 2 Points**: 31  
**Total Sprint 3 Points**: 18  
**Total Sprint 4 Points**: 39  
**Total Sprint 5 Points**: 21  

**Phase 1 Total (Sprints 1-8)**: ~200 points

---

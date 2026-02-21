# RAMZEE Architecture Specification
## Technical Blueprint for Scale

**Version**: 1.0  
**Last Updated**: February 21, 2026  
**Target Team Size**: 5-8 Engineers  
**Timeline**: 18-month MVP to Series A  

---

## 1. System Architecture Overview

### High-Level Architecture Diagram

```
[Mobile Clients] ──→ [API Gateway] ──→ [Load Balancer]
     (iOS/Android)        (Auth)            │
                                            ├─→ [User Service]
                                            ├─→ [Bleat Service]
                                            ├─→ [Feed Service]
                                            ├─→ [Social Service]
                                            └─→ [Push Service]
                                            
                                    ↓
                    [Microservices Architecture]
                    
            [Data Layer] ← [Cache Layer] → [Search Layer]
                  │             │              │
            PostgreSQL      Redis          Elasticsearch
```

### Architecture Philosophy
- **Scalability First**: Designed to handle 100K→1M MAU growth
- **Microservices**: Independent service scaling
- **Event-Driven**: Async processing for real-time features
- **Mobile-First**: Native iOS & Android apps
- **Always-On**: 99.9% uptime SLA required

---

## 2. Technology Stack

### Backend
| Layer | Technology | Rationale |
|-------|-----------|-----------|
| **Runtime** | Node.js 20 LTS (TypeScript) | Fast, async-native, JS ecosystem |
| **Framework** | Express.js + NestJS structure | Production-grade, modular |
| **Primary DB** | PostgreSQL 15 | ACID compliance, complex queries |
| **Cache** | Redis 7 | Session, rate-limiting, real-time features |
| **Search** | Elasticsearch 8 | Full-text search on Bleats/Horns |
| **Message Queue** | RabbitMQ or Kafka | Event streaming, async processing |
| **File Storage** | AWS S3 | Profile pictures, media uploads |
| **CDN** | CloudFront | Image/asset distribution |

### Frontend
| Platform | Technology |
|----------|-----------|
| **iOS** | Swift + SwiftUI |
| **Android** | Kotlin + Jetpack Compose |
| **Web** | React 18 + TypeScript (admin/web) |
| **State Management** | Redux Toolkit (web), native state (mobile) |
| **Real-time** | Socket.io / WebSocket for live features |

### DevOps & Infrastructure
| Component | Technology |
|-----------|-----------|
| **Cloud Provider** | AWS (primary), optional multi-cloud |
| **Container Orchestration** | Kubernetes (EKS) for scaling |
| **CI/CD** | GitHub Actions + ArgoCD |
| **Monitoring** | Datadog, Prometheus, Grafana |
| **Logging** | ELK Stack (Elasticsearch, Logstash, Kibana) |
| **IaC** | Terraform |

---

## 3. Core Services Architecture

### 3.1 User Service
**Responsibility**: Authentication, profiles, authorization
- User registration & onboarding
- OAuth integration (URI SSO, Google)
- Profile management
- Role-based access control (RBAC)

**Data Model**:
```
users
├── id (UUID)
├── email
├── uri_netid
├── username
├── password_hash
├── profile_bio
├── avatar_url
├── shield_badges []
├── created_at
└── updated_at

sessions
├── id
├── user_id (FK)
├── token
├── expires_at
└── device_info
```

### 3.2 Bleat Service
**Responsibility**: Bleat creation, storage, retrieval
- Create/edit/delete Bleats
- Bleat versioning (edit history)
- Media handling (images, videos)
- Filtering & search integration

**Data Model**:
```
bleats
├── id (UUID)
├── user_id (FK)
├── content (text)
├── media_urls []
├── horn_tags []
├── created_at
├── edited_at
├── deleted_at
├── visibility (public/private)
└── reply_to_id (if threaded)

bleat_engagement
├── id
├── bleat_id (FK)
├── huff_count
├── ramblast_count
├── reply_count
└── last_updated
```

### 3.3 Feed Service
**Responsibility**: Timeline generation, ranking, personalization
- The Woolshed (home timeline)
- Ranking algorithm (recency + engagement + social graph)
- Pagination & infinite scroll
- Caching layer for performance

**Algorithm**:
```
Score = (base_weight × time_decay) + (huff_weight × huffs) + (friend_boost × social_graph_proximity)
```

### 3.4 Social Service
**Responsibility**: Following, Huffs, RamBlasts, Herd management
- Follow/unfollow relationships
- Huff (like) functionality
- RamBlast (retweet) tracking
- Herd management & discovery

**Data Model**:
```
relationships
├── id
├── follower_id
├── following_id
├── created_at
└── blocked (boolean)

huffs
├── id
├── user_id
├── bleat_id
└── created_at

ramblasts
├── id
├── user_id
├── bleat_id
├── original_author_id
└── created_at
```

### 3.5 Messaging Service
**Responsibility**: Whispers (direct messages) & real-time communication
- Direct message threading
- Read receipts
- Typing indicators
- WebSocket connection management

### 3.6 Push Notification Service
**Responsibility**: Bell Rings (notifications)
- Real-time event stream processing
- Device token management (FCM/APNS)
- User preference handling
- Analytics on notification engagement

### 3.7 Search & Discovery Service
**Responsibility**: Ram Rush (trending), Horns (hashtags), search
- Real-time trend calculation
- Hashtag indexing & aggregation
- Full-text search on Bleats
- Trending algorithm (frequency + recency)

---

## 4. Data Flow & Event Architecture

### Real-Time Event Stream (RabbitMQ/Kafka)

```
Event Producers:
├── User Service → user.created, user.updated
├── Bleat Service → bleat.created, bleat.replied, bleat.deleted
├── Social Service → user.followed, bleat.huffed, bleat.ramblasted
└── Messaging Service → message.sent

Event Consumers:
├── Feed Service → Invalidate caches when needed
├── Push Service → Send Bell Rings
├── Analytics Service → Track engagement
├── Search Service → Index new content
└── Notification Service → Update counts
```

### Data Consistency Model
- **Strongly Consistent**: User auth, financial data, deletions
- **Eventually Consistent**: Feed rankings, counts (huffs, ramblasts)
- **Caching Strategy**: Redis for hot data (within 5-min staleness)

---

## 5. Security Architecture

### Authentication & Authorization
- **Auth Flow**: JWT + Refresh Tokens
- **Session Management**: Redis-backed sessions (15-min expiry)
- **OAuth**: URI SSO integration for .edu domain verification
- **RBAC**: User, Moderator, Admin roles

### Data Protection
- **Encryption**: TLS 1.3 for all transport, AES-256 for sensitive fields
- **Secrets Management**: AWS Secrets Manager
- **CORS**: Whitelist approved domains
- **Rate Limiting**: 100 req/min per user, burst to 500

### Compliance
- **Privacy**: FERPA compliance for educational data
- **Data Retention**: User can export/delete data (GDPR-style)
- **Moderation**: Abuse reporting & content flagging system

---

## 6. Database Schema (PostgreSQL)

### Core Tables

```sql
-- Users (described above)
CREATE TABLE users (
  id UUID PRIMARY KEY,
  uri_netid VARCHAR(50) UNIQUE,
  email VARCHAR(255) UNIQUE,
  username VARCHAR(100) UNIQUE,
  password_hash VARCHAR(255),
  profile_bio TEXT,
  avatar_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Bleats
CREATE TABLE bleats (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  edited_at TIMESTAMP,
  deleted_at TIMESTAMP,
  huff_count INT DEFAULT 0,
  ramblast_count INT DEFAULT 0,
  reply_count INT DEFAULT 0
);

-- Bleats Engagement
CREATE TABLE bleat_huffs (
  id UUID PRIMARY KEY,
  bleat_id UUID REFERENCES bleats(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(bleat_id, user_id)
);

-- Relationships (follow)
CREATE TABLE relationships (
  id UUID PRIMARY KEY,
  follower_id UUID REFERENCES users(id) ON DELETE CASCADE,
  following_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(follower_id, following_id)
);

-- Horns (Hashtags)
CREATE TABLE horns (
  id UUID PRIMARY KEY,
  tag VARCHAR(100) UNIQUE,
  created_at TIMESTAMP,
  trend_score FLOAT,
  search_rank INT
);

-- Whispers (DMs)
CREATE TABLE whispers (
  id UUID PRIMARY KEY,
  sender_id UUID REFERENCES users(id),
  recipient_id UUID REFERENCES users(id),
  content TEXT,
  read_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 7. API Specification (RESTful + WebSocket)

### Key Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/v1/auth/register` | User signup |
| POST | `/api/v1/auth/login` | User login |
| POST | `/api/v1/bleats` | Create Bleat |
| GET | `/api/v1/bleats/:id` | Get Bleat |
| GET | `/api/v1/feed/woolshed` | Get home timeline |
| POST | `/api/v1/bleats/:id/huffs` | Huff a Bleat |
| POST | `/api/v1/bleats/:id/ramblasts` | RamBlast |
| GET | `/api/v1/search/ram-rush` | Get trending |
| POST | `/api/v1/relationships/:userId/follow` | Follow user |
| WebSocket | `/ws/feed` | Real-time timeline updates |

---

## 8. Scalability & Performance

### Caching Strategy (Redis)
```
- User profiles: Cache 1 hour
- Feed data: Cache 5 minutes
- Trends: Cache 1 minute
- Sessions: Cache until expiry
```

### Database Optimization
- Indexing on: user_id, created_at, horn_tags
- Partitioning: Bleats by date (monthly)
- Read replicas for analytics queries

### Load Handling
- **Horizontal Scaling**: Services auto-scale with Kubernetes
- **Rate Limiting**: Token bucket algorithm (Redis-backed)
- **Queue**: Async processing for heavy tasks (trending calculation)

---

## 9. Monitoring & Observability

### Metrics to Track
- API latency (p50, p95, p99)
- Error rates by service
- Database query times
- Cache hit ratio
- WebSocket connection count
- Push notification delivery rate

### Logging Strategy
- **Structured Logging**: JSON format with request IDs
- **Log Levels**: ERROR, WARN, INFO (DEBUG in dev)
- **Retention**: 30 days in ELK, 7 days in CloudWatch

### Alerting
- API latency > 500ms (p95): WARN
- Error rate > 1%: ALERT
- Database CPU > 80%: WARN
- Memory usage > 85%: WARN

---

## 10. Deployment Strategy

### Environments
1. **Development**: Local Docker Compose + test data
2. **Staging**: Full production replica, used for testing
3. **Production**: Multi-AZ AWS setup

### CI/CD Pipeline
```
Code Push → GitHub Actions:
  1. Run linters (ESLint, Prettier)
  2. Run unit tests (Jest)
  3. Build Docker image
  4. Push to ECR
  5. Deploy to staging (automatic)
  6. Run integration tests
  7. Manual approval for production
  8. Deploy to production (rolling update)
```

### Rollback Strategy
- Canary deployment: 10% traffic first, monitor 30 min
- If issues: automatic rollback
- Blue-green deployment for zero downtime

---

## 11. Team Structure & Responsibilities (5-8 Engineers)

| Role | Count | Responsibilities |
|------|-------|------------------|
| **Backend Lead** | 1 | Architecture, microservices design |
| **Backend Engineers** | 2-3 | Service implementation, database |
| **Mobile Lead** | 1 | iOS/Android architecture |
| **Mobile Engineers** | 1-2 | Native app development |
| **DevOps/Infrastructure** | 1 | Kubernetes, CI/CD, monitoring |

### Sprint Responsibilities
- **Sprint Planning**: Architecture Lead + Tech Leads
- **Code Review**: Cross-team, minimum 2 reviewers
- **On-Call**: Rotating weekly

---

## 12. Success Metrics & KPIs

| Metric | Target (MVP) | Target (6mo) |
|--------|-------------|------------|
| API Response Time (p95) | <200ms | <150ms |
| Uptime | 99.9% | 99.95% |
| Error Rate | <0.5% | <0.1% |
| Feed Load Time | <1s | <500ms |
| Database Query Time (p95) | <100ms | <50ms |
| Cache Hit Ratio | 75%+ | 85%+ |

---

## Conclusion

This architecture supports RAMZEE's growth from 10K to 1M users with:
- **Modularity**: Independent service scaling
- **Resilience**: Multi-AZ deployment, circuit breakers
- **Developer Velocity**: Clear service boundaries
- **Operational Excellence**: Full observability + automation

**Next Phase**: Build epics, stories, and sprint backlog based on this architecture.

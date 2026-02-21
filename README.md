# 🐏 RAMZEE - Campus Social Network

**RAMZEE** is a social network platform built exclusively for students at the University of Rhode Island, where students share *Bleats* (messages), give *Huffs* (likes), and *RamBlast* (retweet) amazing content.

## Quick Start

### Prerequisites
- Node.js 20+
- PostgreSQL 15+
- Redis 7+
- Elasticsearch 8+
- Docker (optional)

### Installation

```bash
# Clone the repository
git clone https://github.com/ramzee-app/ramzee.git
cd ramzee

# Copy environment variables
cp .env.example .env

# Install dependencies
npm install

# Run database migrations
npm run migrate

# Start development server
npm run dev
```

The API will be available at `http://localhost:3000`

## Project Structure

```
ramzee/
├── backend/
│   ├── src/
│   │   ├── services/          # Business logic (UserService, BeatService, etc)
│   │   ├── routes/            # API endpoints
│   │   ├── models/            # Database models
│   │   ├── controllers/       # Request handlers
│   │   ├── middleware/        # Express middleware (auth, validation)
│   │   ├── utils/             # Helper functions
│   │   └── index.ts           # App entry point
│   ├── tests/                 # Test suites
│   ├── config/                # Configuration files
│   └── scripts/               # Database migrations, seeding
├── mobile/
│   ├── ios/                   # Swift/SwiftUI app
│   └── android/               # Kotlin/Jetpack Compose app
├── web/
│   └── admin/                 # Admin dashboard (React)
├── infrastructure/            # Kubernetes manifests, Terraform configs
├── docs/                      # Documentation files
├── ARCHITECTURE_SPECIFICATION.md
├── EPICS_STORIES_SPRINTS_QA.md
├── package.json
├── tsconfig.json
├── .env.example
└── README.md
```

## Architecture

### Technology Stack
- **Backend**: Node.js, Express, TypeScript
- **Database**: PostgreSQL (primary), Redis (cache), Elasticsearch (full-text search)
- **Message Queue**: RabbitMQ
- **Mobile**: Swift (iOS), Kotlin (Android)
- **Cloud**: AWS (S3, CloudFront, RDS, ECS/EKS)
- **DevOps**: Docker, Kubernetes, Terraform

### Core Services
1. **User Service** - Authentication, profiles, authorization
2. **Bleat Service** - Create, edit, delete bleats with media
3. **Feed Service** - Timeline ranking and generation
4. **Social Service** - Follow, Huff, RamBlast relationships
5. **Messaging Service** - Direct messages (Whispers)
6. **Push Service** - Bell Rings (notifications)
7. **Search Service** - Full-text search, trending (Ram Rush)

See [ARCHITECTURE_SPECIFICATION.md](ARCHITECTURE_SPECIFICATION.md) for detailed architecture.

## Development

### Running Tests
```bash
npm test                  # Run all tests
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage report
```

### Code Quality
```bash
npm run lint              # Check for linting errors
npm run lint:fix          # Auto-fix linting errors
npm run format            # Format code with Prettier
```

### Database
```bash
npm run migrate           # Run migrations
npm run seed              # Seed test data
```

## API Documentation

### Authentication
- **Register**: `POST /api/v1/auth/register`
- **Login**: `POST /api/v1/auth/login`
- **Refresh**: `POST /api/v1/auth/refresh`

### Bleats (Posts)
- **Create**: `POST /api/v1/bleats`
- **Get**: `GET /api/v1/bleats/:id`
- **Edit**: `PATCH /api/v1/bleats/:id`
- **Delete**: `DELETE /api/v1/bleats/:id`

### Feed
- **Woolshed (Home Timeline)**: `GET /api/v1/feed/woolshed`

### Social
- **Follow User**: `POST /api/v1/relationships/:userId/follow`
- **Huff Bleat**: `POST /api/v1/bleats/:id/huffs`
- **RamBlast**: `POST /api/v1/bleats/:id/ramblasts`

### Search
- **Search Bleats**: `GET /api/v1/search?q=keyword`
- **Trending (Ram Rush)**: `GET /api/v1/search/ram-rush`
- **Hashtags (Horns)**: `GET /api/v1/search/horns/:tag`

### Direct Messages (Whispers)
- **Send Message**: `POST /api/v1/messaging/whispers`
- **Get Conversations**: `GET /api/v1/messaging/whispers/conversations`

### User Profiles
- **Get Profile**: `GET /api/v1/users/:id`
- **Update Profile**: `PATCH /api/v1/users/profile`

## Deployment

### Development Environment
```bash
docker-compose up
```

### Production
See [EPICS_STORIES_SPRINTS_QA.md](EPICS_STORIES_SPRINTS_QA.md) for deployment checklist.

Infrastructure as Code: `infrastructure/terraform/`

## Roadmap

### Phase 1: MVP & URI Launch (Q1 2026)
- ✅ Core social features
- ✅ iOS/Android apps
- ✅ Home timeline
- ✅ Real-time notifications

### Phase 2: Multi-Campus Scale (Q2-Q3 2026)
- Campus-specific features
- Inter-campus discovery
- Performance optimization

### Phase 3: Monetization & Series A (Q4 2026+)
- Premium Shepherd tier
- Campus partnerships
- Analytics dashboard

See [RAMZEE_STRATEGIC_ROADMAP.md](RAMZEE_STRATEGIC_ROADMAP.md) for business strategy.

## Contributing

See [EPICS_STORIES_SPRINTS_QA.md](EPICS_STORIES_SPRINTS_QA.md) for sprint planning and issue tracking.

### Development Workflow
1. Create a feature branch: `git checkout -b feature/issue-number-description`
2. Make changes and commit: `git commit -m "feat: description"`
3. Push to remote: `git push origin feature/...`
4. Create a Pull Request
5. Request code review (minimum 2 reviewers)
6. Merge to main

### Commit Message Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

## Testing

All code requires:
- Unit tests (80%+ coverage)
- Integration tests
- E2E tests for critical paths

Run: `npm test`

## Documentation

- [Architecture Specification](ARCHITECTURE_SPECIFICATION.md)
- [Feature Overview](RAMZEE_FEATURE_OVERVIEW.md)
- [Strategic Roadmap](RAMZEE_STRATEGIC_ROADMAP.md)
- [Epics, Stories, Sprints, QA](EPICS_STORIES_SPRINTS_QA.md)

## Support

- 📧 Email: support@ramzee.local
- 💬 Slack: #ramzee-dev
- 📋 Issues: GitHub Issues

## License

MIT License - see LICENSE file for details

## Team

👥 RAMZEE Development Team
- Backend Lead: [Name]
- Mobile Lead: [Name]
- DevOps Lead: [Name]
- Product Owner: [Name]

---

**RAMZEE: Where Rams Unite** 🐏✨

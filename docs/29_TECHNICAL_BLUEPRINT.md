# COSMOS EXPLORER
## Technical Blueprint

**Project Name:** Cosmos Explorer  
**Document Type:** Technical Blueprint  
**Phase:** 1.8 — Technical Design and Project Setup  
**Task:** 1.8.6  
**Version:** 1.0  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Review all Stage 2 decisions together and confirm that the product design, architecture, stack, project setup, and testing strategy form one implementable technical blueprint.

The blueprint checks:

- Alignment with the approved Stage 1 MVP.
- Consistency across design and architecture documents.
- Feasibility of the selected stack.
- Database and API coverage.
- Security and privacy.
- Project structure and development workflow.
- Testing and release readiness.
- Unresolved decisions and implementation risks.

## 2. Approved Product Baseline

The MVP is a **Saturn-focused guided journey** for:

- A technology and coding learner.
- A curious beginner.
- A space enthusiast.

The core journey:

1. Starts from Home.
2. Opens a basic 3D Saturn visualization.
3. Supports rotate, zoom, and reset.
4. Presents 4-6 guided facts.
5. Provides credible source context.
6. Discloses visual simplifications.
7. Completes with a learning summary.
8. Supports replay and exit.

Authentication and basic profile management are P1 supporting capabilities. They must not block the core journey.

## 3. Scope Change Record

After the initial Stage 1 scope was approved, the following P1 additions were explicitly approved:

- Basic account creation.
- Sign-in and sign-out.
- Basic profile with name, email, and preferences.
- Runtime read-only NASA API integration for source metadata.

The following remain excluded:

- Saved discoveries.
- Learning progress.
- Full Solar System navigation.
- Deep-space exploration.
- Missions.
- AI assistant.
- ML laboratory.
- Robotics simulation.
- Admin dashboard.

The core P0 release gate remains unchanged.

## 4. Final Design Blueprint

### Information architecture

Primary areas:

- Home.
- Saturn Experience.
- Sources.
- About.
- Authentication and Profile as P1 supporting areas.

### Sitemap

Routes:

- `/`
- `/saturn`
- `/sources`
- `/sources/:sourceId`
- `/about`
- `/login`
- `/register`
- `/profile`

Future routes remain inactive.

### User journey

The primary flow is:

**Home → Saturn → 3D controls → Guided facts → Source verification → Completion → Replay or exit**

Authentication and profile are optional supporting flows.

### UI/UX

- Focused and calm.
- Dark cosmic gradient with sparse stars.
- Restrained accent colors.
- WCAG 2.1 AA.
- Responsive desktop, tablet, and mobile layouts.
- Clear loading, error, empty, and 404 states.

### Components

The component inventory includes:

- Header and mobile navigation.
- Buttons and text links.
- Saturn scene and controls.
- Fact panel and progress.
- Source card and detail.
- Authentication form.
- Profile form.
- Loading, error, empty, and not-found states.
- Completion summary.

## 5. Final Architecture Blueprint

```mermaid
flowchart LR
    USER[User] --> WEB[React Frontend]
    WEB --> API[Express API]
    API --> AUTH[Authentication]
    API --> CONTENT[Saturn Content]
    API --> SOURCES[Sources]
    API --> PROFILE[Profile]
    AUTH --> DB[(MongoDB)]
    CONTENT --> DB
    SOURCES --> DB
    PROFILE --> DB
    API --> NASA[NASA API]
    NASA --> API
    WEB --> THREE[Three.js 3D Layer]
```

### Frontend

- React.
- Vite.
- JavaScript.
- React Router.
- Three.js, React Three Fiber, and Drei.
- Custom CSS with design tokens.

### Backend

- Node.js LTS.
- Express.
- Modular monolith.
- Routes, controllers, services, repositories.
- JWT authentication.
- bcrypt password hashing.

### Database

- MongoDB.
- Mongoose.
- Users with embedded profiles.
- Saturn facts with embedded source snapshots.
- Source records.
- Source-fact relationships.

### External integration

- NASA APIs.
- Backend proxy only.
- Server-side API key.
- Source metadata cache.
- Provider validation and fallback handling.

## 6. API Blueprint

The API uses:

- Base path `/api/v1`.
- JSON.
- Consistent data/error envelopes.
- Cursor pagination.
- JWT bearer authentication for protected routes.
- HTTP-only secure cookies for access and refresh token handling.

### Core endpoints

- `GET /api/v1/saturn/facts`
- `GET /api/v1/saturn/facts/:slug`
- `GET /api/v1/sources`
- `GET /api/v1/sources/:slug`
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`
- `GET /api/v1/profile`
- `PATCH /api/v1/profile`
- `GET /api/v1/health`

No unapproved feature endpoints are included.

## 7. Security Blueprint

Security controls include:

- HTTP-only secure cookies.
- 60-minute access token.
- Rotating refresh token.
- Server-side secrets.
- JWT signature, expiry, issuer, and audience validation.
- Profile ownership authorization.
- Input validation at frontend, API, and database boundaries.
- XSS, CSRF, and NoSQL injection protections.
- Rate limits.
- CORS restrictions.
- Security headers.
- Safe logging and redaction.
- Provider key protection.
- Data minimization.

The core Saturn journey remains usable without authentication.

## 8. Project Blueprint

Repositories:

1. `cosmos-explorer-web`
2. `cosmos-explorer-api`

Repository structure:

- Feature-based frontend modules.
- Feature-based backend modules.
- Shared components and utilities.
- Tests and documentation.
- Docker configuration.

Dependency direction:

```text
Frontend:
pages -> components -> hooks -> services -> API client

Backend:
routes -> controllers -> services -> repositories -> models/database
```

## 9. Development Blueprint

Development environment:

- Windows.
- VS Code.
- Chrome.
- Node.js LTS.
- npm.
- Docker MongoDB.
- Postman.
- Docker for frontend and backend.

Git workflow:

- `main`
- `develop`
- `feature/*`
- `fix/*`
- `docs/*`
- Short descriptive commits.
- Feature branch to `develop`, then reviewed release to `main`.

## 10. Testing Blueprint

Testing tools:

- Vitest.
- Testing Library.
- Playwright.

Test layers:

- Unit.
- Component.
- Integration.
- API.
- E2E.
- Accessibility.
- Security.
- Responsive.
- Cross-browser.
- Scientific source review.
- 3D performance.

Browser matrix:

- Chrome.
- Firefox.
- Edge.

Performance gates:

- Meaningful content within 3 seconds.
- Stable 30 FPS on the approved target device.

## 11. Cross-Document Consistency Review

| Area | Result |
|---|---|
| Stage 1 MVP and Stage 2 scope | Consistent after P1 scope update |
| IA, sitemap, flows, and navigation | Consistent |
| Wireframes, high-fidelity spec, and components | Consistent |
| HLD, LLD, database, API, and security | Consistent |
| Stack and project structure | Consistent |
| Development environment and Git workflow | Consistent |
| Testing strategy and success criteria | Consistent |
| Future features | Explicitly deferred |
| Auth/profile P1 scope | Included without blocking core journey |
| NASA API integration | Defined as backend-only runtime integration |

## 12. Conflicts and Resolutions

### Conflict 1: Full-stack learning versus MVP simplicity

**Resolution:** Keep full-stack architecture for learning but do not add unapproved product features.

### Conflict 2: Authentication versus core journey independence

**Resolution:** Authentication is P1 and optional; the Saturn journey remains usable without it.

### Conflict 3: Embedded source metadata versus source authority

**Resolution:** Source records are authoritative; embedded fact snapshots require a documented review and synchronization rule.

### Conflict 4: JWT convenience versus XSS risk

**Resolution:** Use HTTP-only secure cookies and rotating refresh tokens rather than localStorage.

### Conflict 5: Full future platform versus MVP focus

**Resolution:** Future modules remain documented only and are not active in routes, navigation, or runtime dependencies.

## 13. Remaining Implementation Decisions

The following decisions are implementation details, not blockers:

1. Exact NASA API endpoint and response shape.
2. Exact password policy.
3. Exact cache TTL.
4. Exact CORS and CSP values.
5. Exact target device for 30 FPS testing.
6. Exact production hosting providers.
7. Exact MongoDB production configuration.

These decisions must be documented before implementation of the affected feature.

## 14. Technical Risks

| Risk | Impact | Mitigation |
|---|---|---|
| NASA API response changes | Source metadata failures | Validate and normalize responses |
| Authentication adds MVP delay | Core journey may be delayed | Keep auth P1 and isolated |
| 3D bundle affects load time | Poor first impression | Lazy-load and measure |
| Source metadata duplicates diverge | Scientific trust decreases | Review and synchronize changes |
| Two repositories create integration drift | API mismatch | Version API contract and run integration tests |
| Docker setup becomes complex | Development slows | Keep one frontend, one backend, and MongoDB |
| Scope expands during build | 12-week target is missed | Apply scope-change rule |

## 15. Stage 3 Handoff

Stage 3 — Core Product Development should begin with:

1. Create the two repositories.
2. Initialize frontend and backend projects.
3. Configure environment variables.
4. Start MongoDB through Docker.
5. Implement the shared API client and health endpoint.
6. Build the frontend foundation.
7. Implement the Saturn content API.
8. Implement the 3D Saturn scene and controls.
9. Implement guided facts and source detail.
10. Add loading, error, and empty states.
11. Implement authentication and profile as P1.
12. Run the approved testing and performance gates.

No future module should be implemented before the MVP gates pass.

## 16. Technical Blueprint Acceptance Criteria

The blueprint is accepted when:

- It matches the approved Stage 1 MVP and P1 scope additions.
- Architecture matches the PRD and design documents.
- The selected stack can implement every P0 feature.
- The database supports required content and profile data.
- APIs are clearly specified.
- Security is planned.
- Project structure is maintainable.
- Development and testing plans are realistic.
- Conflicts are resolved.
- Remaining decisions are explicit and non-blocking.

---

## Review Checklist

- [x] Product scope and P1 scope changes are documented.
- [x] Design, architecture, database, API, security, and stack are consistent.
- [x] The MVP can be built with the selected technologies.
- [x] Authentication and profile do not block the core journey.
- [x] NASA API integration remains backend-only.
- [x] Future features are explicitly deferred.
- [x] Remaining implementation decisions are identified.
- [x] Stage 3 handoff is clear and executable.

**Status:** Approved.

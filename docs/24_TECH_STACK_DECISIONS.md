# COSMOS EXPLORER
## Technology Stack Decisions

**Project Name:** Cosmos Explorer  
**Document Type:** Technology Stack Decisions  
**Phase:** 1.8 — Technical Design and Project Setup  
**Task:** 1.8.1  
**Version:** 1.0  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Choose technologies that satisfy the approved MVP, support the learning goals, and remain maintainable for a single student developer.

The stack is selected based on:

- Product requirements.
- Learning objectives.
- Complexity.
- Performance.
- Ecosystem.
- Cost.
- Maintainability.
- Deployment feasibility.

No technology is included solely because it is popular or available.

## 2. Final MVP Stack

| Area | Decision |
|---|---|
| Frontend framework | React |
| Build tool | Vite |
| Language | JavaScript |
| Routing | React Router |
| 3D | Three.js + React Three Fiber + Drei |
| Styling | Custom CSS with design tokens |
| Backend runtime | Node.js LTS |
| Backend framework | Express.js |
| Database | MongoDB |
| Database modeling | Mongoose |
| Authentication | JWT with `jsonwebtoken` and `bcrypt` |
| Package manager | npm |
| Unit/component testing | Vitest + Testing Library |
| End-to-end testing | Playwright |
| Containerization | Docker for frontend and backend |
| Version control | Git and GitHub |

## 3. Frontend Decisions

### React with Vite

**Why selected**

- Component-based structure matches the approved component inventory.
- Strong ecosystem and documentation.
- Vite provides a fast development server and build process.
- React supports the interactive Saturn and source flows.

**Trade-off**

- React requires deliberate state and component boundaries.
- It does not solve architecture automatically.

### JavaScript

**Why selected**

- Matches the project learning direction.
- Lower initial setup complexity than TypeScript.
- Supports a gradual transition to TypeScript later.

**Trade-off**

- Less compile-time type safety.
- Requires stronger validation and testing discipline.

### React Router

**Why selected**

- Supports the approved routes:
  - `/`
  - `/saturn`
  - `/sources`
  - `/sources/:sourceId`
  - `/about`
- Provides route-level organization and browser navigation.

**Trade-off**

- Adds a routing dependency for a small MVP.
- It is still required for clear page-level navigation.

### Custom CSS with Design Tokens

**Why selected**

- Directly implements the approved visual system.
- Avoids a large utility-class or design-framework dependency.
- Supports reusable CSS variables and component styles.
- Keeps the learning scope focused.

**Trade-off**

- Requires consistent naming and documentation.
- A larger project may later benefit from a CSS architecture or design system package.

## 4. 3D Decisions

### Three.js + React Three Fiber + Drei

**Why selected**

- Three.js provides the rendering foundation.
- React Three Fiber connects Three.js with React components.
- Drei provides useful controls and scene helpers.
- The combination supports the approved basic Saturn interaction.

**Trade-off**

- 3D performance and asset loading require deliberate testing.
- The stack does not automatically guarantee scientific accuracy.
- The MVP must remain a simplified representation.

### 3D MVP boundary

The stack will support:

- Basic Saturn rendering.
- Rotation.
- Zoom.
- Reset.
- Loading and error states.

It will not implement:

- Full orbital physics.
- Real-scale simulation.
- Deep-space rendering.
- Robotics physics.

## 5. Backend Decisions

### Node.js LTS with Express

**Why selected**

- Uses JavaScript across frontend and backend.
- Express supports a simple modular API.
- The ecosystem provides mature testing and middleware tools.
- It matches the approved routes, controllers, services, and repositories pattern.

**Trade-off**

- Express does not impose a strong architecture.
- Folder discipline and validation are required.

### API boundary

The backend will:

- Serve approved Saturn and source data.
- Handle authentication and profile routes.
- Proxy external astronomy API requests.
- Apply validation and error handling.
- Protect secrets.

## 6. Database Decisions

### MongoDB with Mongoose

**Why selected**

- Matches the approved document model.
- Supports embedded profile and source metadata.
- Mongoose provides schemas, validation, and model organization.
- The project remains understandable for a single developer.

**Trade-off**

- Mongoose adds abstraction and can hide query behavior.
- Schema validation and indexes must still be designed explicitly.
- Source metadata consistency requires a documented synchronization rule.

## 7. Authentication Decisions

### `jsonwebtoken` with `bcrypt`

**Why selected**

- Supports the approved JWT access-token design.
- `bcrypt` provides password hashing.
- Both libraries keep the implementation understandable.
- The project can learn authentication concepts directly.

**Trade-off**

- The team is responsible for secure configuration and refresh-token handling.
- A managed provider could reduce operational risk but adds a service dependency.

### Security requirements

- HTTP-only secure cookies.
- Rotating refresh tokens.
- 60-minute access token.
- CSRF protections.
- Server-side secrets.
- No localStorage token storage.

## 8. Testing Decisions

### Vitest + Testing Library

**Why selected**

- Vitest provides fast unit and integration testing.
- Testing Library emphasizes user-visible behavior.
- It integrates well with a React/Vite project.

### Playwright

**Why selected**

- Tests critical end-to-end journeys in a real browser.
- Supports desktop and mobile viewport checks.
- Can verify source return and keyboard behavior.

### Test scope

The MVP will test:

- Core Saturn journey.
- 3D controls.
- Fact navigation.
- Source detail and return.
- Authentication.
- Profile updates.
- API validation.
- Error and loading states.
- Accessibility-critical interactions.

## 9. Package and Runtime Decisions

### npm

**Why selected**

- Standard and widely supported.
- Simple for a student project.
- Works with the selected frontend and backend tools.

### Node.js LTS

**Why selected**

- Stable runtime baseline.
- Better long-term support than a current-only release.
- Suitable for Express and testing tools.

## 10. Containerization Decision

### Docker for frontend and backend

**Why selected**

- Creates a consistent local and deployment environment.
- Helps the project learn containerization.
- Supports repeatable frontend/backend startup.

**Trade-off**

- Docker adds setup and troubleshooting complexity.
- It should not hide environment or dependency problems.
- MongoDB may be run through Docker if the final environment plan confirms it.

Docker is not a reason to add microservices.

## 11. Deferred Technologies

The following technologies are not required for the MVP:

| Technology | Reason for deferral |
|---|---|
| Tailwind CSS | Custom CSS already supports the approved design system |
| TypeScript | JavaScript is sufficient for the initial learning scope |
| Redis | No validated cache or queue requirement |
| Chart.js or Recharts | No approved data visualization in the MVP |
| Python/NumPy/Pandas | No approved ML or data science module |
| PyTorch/scikit-learn | No approved ML experiment |
| LLM APIs and RAG | AI assistant remains future scope |
| WebSockets | No real-time feature in the MVP |
| Microservices | Unnecessary operational complexity |
| Kubernetes | Premature for MVP scale |
| CI/CD platform-specific tools | GitHub Actions can be evaluated during setup |

## 12. Decision Matrix

| Decision | Requirement fit | Learning value | Complexity | Final |
|---|---|---|---|---|
| React/Vite | High | High | Moderate | Selected |
| JavaScript | High | High | Low | Selected |
| Custom CSS | High | High | Low | Selected |
| R3F/Drei | High | High | Moderate | Selected |
| Express | High | High | Moderate | Selected |
| MongoDB/Mongoose | High | High | Moderate | Selected |
| JWT/bcrypt | High | High | Moderate | Selected |
| Vitest/Playwright | High | High | Moderate | Selected |
| Docker | Medium | High | Moderate | Selected |
| Tailwind | Medium | Medium | Low | Deferred |
| TypeScript | Medium | High | Moderate | Deferred |
| Redis | Low | Medium | Moderate | Deferred |
| Microservices | Low | Medium | High | Deferred |

## 13. Stack Risks

| Risk | Impact | Mitigation |
|---|---|---|
| JavaScript lacks compile-time type safety | Runtime errors may appear later | Strong validation and tests |
| 3D bundle increases load time | Poor initial experience | Lazy loading and performance checks |
| Mongoose hides query behavior | Difficult debugging | Use focused repositories and query tests |
| JWT implementation mistakes | Account compromise | Follow security plan and test auth flows |
| Docker setup adds friction | Development slows | Provide a simple documented compose setup |
| Too many tools are introduced | Learning focus decreases | Keep the approved stack only |

## 14. Stack Review Rule

A technology may be added only if:

1. A validated feature requires it.
2. It solves a clear problem.
3. Its complexity is acceptable.
4. It is documented and tested.
5. It does not replace a simpler approved tool without a reason.

---

## Review Checklist

- [x] The stack matches the approved MVP.
- [x] JavaScript, React, R3F/Drei, Express, MongoDB/Mongoose, and testing tools are justified.
- [x] Authentication and security choices are compatible.
- [x] Docker is included without introducing microservices.
- [x] Deferred technologies are clearly identified.
- [x] Complexity remains realistic for a student developer.
- [x] The stack supports future expansion without pre-building it.

**Status:** Approved.

# COSMOS EXPLORER
## Development Environment

**Project Name:** Cosmos Explorer  
**Document Type:** Development Environment  
**Phase:** 1.8 — Technical Design and Project Setup  
**Task:** 1.8.3  
**Version:** 1.0  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Define the software, runtime versions, tools, environment variables, local services, and development workflow required to build Cosmos Explorer.

This document is a plan. Detailed setup commands should be added only after the environment plan is approved.

## 2. Development Baseline

| Area | Decision |
|---|---|
| Operating system | Windows |
| Code editor | Visual Studio Code |
| Browser | Chrome |
| Runtime | Node.js LTS |
| Package manager | npm |
| Local database | MongoDB in Docker |
| API testing | Postman |
| Containers | Docker for frontend and backend |
| Version control | Git |
| Repository hosting | GitHub |

## 3. Required Software

### Core tools

- Node.js LTS.
- npm.
- Git.
- Docker Desktop with Docker Compose.
- Visual Studio Code.
- Chrome.
- Postman.

### Optional but recommended VS Code extensions

- ESLint.
- Prettier.
- Docker.
- MongoDB for VS Code.
- Playwright Test for VS Code.
- REST Client, if needed.

Extensions should support the workflow but must not replace repository configuration.

## 4. Runtime Versions

The project should pin:

- Node.js major LTS version.
- npm major version.
- MongoDB major version.
- Docker Compose format.

Exact patch versions should be documented in the repositories after the initial setup is validated.

The project should avoid:

- Using an unpinned latest Node.js version.
- Mixing npm and another package manager.
- Running an unsupported MongoDB version.

## 5. Frontend Development Requirements

- Vite development server.
- React and React Router.
- Three.js, React Three Fiber, and Drei.
- Custom CSS.
- Vitest and Testing Library.
- Playwright for critical E2E flows.
- Browser developer tools.

The frontend should expose a local development URL that can be used by:

- Chrome.
- Playwright.
- The backend's CORS configuration.

## 6. Backend Development Requirements

- Node.js LTS.
- Express.
- Mongoose.
- JWT and bcrypt libraries.
- Request validation library or repository-standard validation.
- Vitest for unit and integration tests.
- MongoDB connection.
- External astronomy API credentials for integration tests when approved.

The backend should expose a local API URL and health endpoint.

## 7. Database Development

### Local MongoDB

Use Docker for local MongoDB:

- Isolated development database.
- Predictable port and credentials.
- No dependency on a local MongoDB installation.
- A separate test database for automated tests.

### Database rules

- Never use production data for local development.
- Use a separate test database.
- Drop or reset test data only in the test environment.
- Keep database credentials in environment variables.
- Add indexes using repository-controlled setup.

## 8. Git Setup

Required:

- Git installed and configured.
- A user name and email for commits.
- A GitHub account.
- Separate repositories:
  - `cosmos-explorer-web`
  - `cosmos-explorer-api`
- `.gitignore` files for dependencies, environment files, logs, and build outputs.

No secrets or local database files should be committed.

## 9. Environment Variables

### Frontend variables

| Variable | Purpose | Example shape |
|---|---|---|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:...` |
| `VITE_APP_ENV` | Environment label | `development` |

Frontend variables must not contain secrets.

### Backend variables

| Variable | Purpose |
|---|---|
| `NODE_ENV` | Runtime environment |
| `PORT` | API port |
| `MONGODB_URI` | Database connection |
| `JWT_SIGNING_SECRET` | Access-token signing |
| `REFRESH_TOKEN_SECRET` | Refresh-token signing |
| `FRONTEND_ORIGIN` | Approved CORS origin |
| `ASTRONOMY_API_BASE_URL` | Provider base URL |
| `ASTRONOMY_API_KEY` | Provider credential |
| `COOKIE_SECURE` | Secure-cookie behavior |
| `COOKIE_SAME_SITE` | Cookie SameSite policy |

Backend secrets must remain server-side.

### Environment file rules

- `.env.example` contains variable names and safe placeholders.
- `.env` is ignored by Git.
- Production secrets are supplied through the deployment platform.
- Development and production secrets must differ.

## 10. Docker Development

### Frontend container

Responsibilities:

- Install frontend dependencies.
- Build or serve the frontend.
- Expose the development or production port.

### Backend container

Responsibilities:

- Install backend dependencies.
- Run the API.
- Connect to MongoDB.
- Expose the API port.

### Docker Compose

May include:

- Frontend service.
- Backend service.
- MongoDB service.
- Network configuration.
- Local volumes for database persistence.

Docker should not introduce microservices or obscure local debugging.

## 11. API Testing

Postman will be used for:

- Manual endpoint testing.
- Authentication flow testing.
- Validation and error response checks.
- External API failure checks.

Automated tests remain the source of truth for regression behavior.

### Recommended Postman collections

- Saturn content.
- Sources.
- Authentication.
- Profile.
- Error and validation cases.
- Health check.

## 12. Browser Testing

Chrome is the primary browser for:

- Manual UI checks.
- Responsive layout checks.
- 3D interaction checks.
- Developer Tools inspection.
- Accessibility checks.

Playwright will verify critical flows in supported browser environments.

## 13. Development Workflow

1. Start MongoDB.
2. Start the backend.
3. Verify the backend health endpoint.
4. Start the frontend.
5. Verify the frontend loads.
6. Confirm frontend-to-backend communication.
7. Run unit and integration tests.
8. Run the critical E2E journey.
9. Check responsive behavior in Chrome.

## 14. Local Port Plan

The exact ports should be documented in each repository after setup.

Suggested separation:

- Frontend development server: one port.
- Backend API: a different port.
- MongoDB: a dedicated local port.

The frontend API base URL must match the backend CORS configuration.

## 15. Development Environment Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Environment variables are missing | Startup failure | Provide `.env.example` and startup checks |
| Docker services use different versions | Inconsistent behavior | Pin versions |
| Production secrets enter local files | Security breach | Ignore `.env` and use safe examples |
| Frontend and backend ports conflict | Development failure | Document and validate ports |
| Database test data contaminates development | Incorrect test results | Use separate test database |
| Too many VS Code extensions are required | Setup becomes heavy | Keep only essential extensions |

## 16. Environment Acceptance Criteria

The environment is ready when:

- Both repositories can be installed with npm.
- The frontend starts on Windows.
- The backend starts and connects to MongoDB.
- The health endpoint responds.
- Frontend and backend can communicate.
- Environment variables are documented without secrets.
- Tests run from the repository.
- Docker containers start consistently.
- Postman can call the approved API.
- Chrome can run the main journey.

---

## Review Checklist

- [x] Required software and runtime baseline are defined.
- [x] VS Code, Chrome, Windows, Docker MongoDB, and Postman are included.
- [x] Frontend and backend environment variables are identified.
- [x] Secrets are excluded from source control.
- [x] Local database and test database separation are clear.
- [x] Docker responsibilities are practical.
- [x] Environment acceptance criteria are measurable.
- [x] Setup commands are intentionally deferred until approval.

**Status:** Approved.

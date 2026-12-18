# COSMOS EXPLORER
## Project Folder Structure

**Project Name:** Cosmos Explorer  
**Document Type:** Project Folder Structure  
**Phase:** 1.8 — Technical Design and Project Setup  
**Task:** 1.8.2  
**Version:** 1.0  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Define a clean and maintainable folder structure for the frontend and backend repositories.

The structure should:

- Match the approved feature modules.
- Keep related code together.
- Separate UI, state, API, and domain logic.
- Support tests and documentation.
- Avoid unnecessary abstraction.
- Remain understandable for a single developer.

## 2. Repository Strategy

Cosmos Explorer uses **two repositories**:

1. `cosmos-explorer-web` — React frontend.
2. `cosmos-explorer-api` — Node.js/Express backend.

The repositories are separate so each can:

- Have an independent dependency lifecycle.
- Use a focused CI workflow.
- Deploy independently.
- Keep frontend and backend responsibilities clear.

The API contract remains documented in the backend repository and shared with the frontend through versioned documentation.

## 3. Frontend Repository Structure

```text
cosmos-explorer-web/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── e2e.yml
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── App.jsx
│   │   ├── router.jsx
│   │   └── providers.jsx
│   ├── features/
│   │   ├── home/
│   │   │   ├── components/
│   │   │   ├── pages/
│   │   │   └── index.js
│   │   ├── saturn/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── scene/
│   │   │   ├── services/
│   │   │   ├── pages/
│   │   │   └── index.js
│   │   ├── sources/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   ├── pages/
│   │   │   └── index.js
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   ├── pages/
│   │   │   └── index.js
│   │   ├── profile/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── services/
│   │   │   ├── pages/
│   │   │   └── index.js
│   │   └── about/
│   │       ├── components/
│   │       ├── pages/
│   │       └── index.js
│   ├── shared/
│   │   ├── components/
│   │   │   ├── buttons/
│   │   │   ├── navigation/
│   │   │   ├── feedback/
│   │   │   └── layout/
│   │   ├── hooks/
│   │   ├── services/
│   │   │   └── apiClient.js
│   │   ├── utils/
│   │   └── constants/
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── globals.css
│   │   ├── layout.css
│   │   └── components.css
│   ├── test/
│   │   ├── setup.js
│   │   └── testUtils.jsx
│   └── main.jsx
├── tests/
│   └── e2e/
│       ├── saturn.spec.js
│       ├── sources.spec.js
│       └── auth.spec.js
├── docs/
│   ├── README.md
│   ├── API_CONTRACT.md
│   └── DESIGN_HANDOFF.md
├── .env.example
├── .gitignore
├── Dockerfile
├── nginx.conf
├── package.json
├── vite.config.js
├── vitest.config.js
├── playwright.config.js
└── README.md
```

## 4. Frontend Folder Responsibilities

### `src/app`

Contains application-wide composition:

- Root component.
- Router.
- Providers.
- Global application setup.

It should not contain feature business logic.

### `src/features`

Contains feature-owned code:

- Pages.
- Components.
- Hooks.
- Services.
- 3D scene code.

Each feature should be understandable without opening unrelated features.

### `src/shared`

Contains reusable code that has a clear cross-feature purpose:

- Buttons.
- Navigation.
- Feedback components.
- Layout.
- API client.
- General utilities.

It should not become a dump for unrelated code.

### `src/styles`

Contains:

- Design tokens.
- Global styles.
- Layout rules.
- Shared component styles.

Feature-specific styles may remain near their components if that improves clarity.

### `tests/e2e`

Contains critical browser journeys:

- Saturn exploration.
- Source verification and return.
- Authentication.
- Profile update.

### `docs`

Contains frontend-specific setup and API integration notes.

## 5. Backend Repository Structure

```text
cosmos-explorer-api/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── security.yml
├── src/
│   ├── app/
│   │   ├── app.js
│   │   ├── routes.js
│   │   └── server.js
│   ├── features/
│   │   ├── auth/
│   │   │   ├── auth.routes.js
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.service.js
│   │   │   ├── auth.repository.js
│   │   │   └── auth.validation.js
│   │   ├── saturn/
│   │   │   ├── saturn.routes.js
│   │   │   ├── saturn.controller.js
│   │   │   ├── saturn.service.js
│   │   │   ├── saturn.repository.js
│   │   │   └── saturn.validation.js
│   │   ├── sources/
│   │   │   ├── sources.routes.js
│   │   │   ├── sources.controller.js
│   │   │   ├── sources.service.js
│   │   │   ├── sources.repository.js
│   │   │   ├── sources.validation.js
│   │   │   └── provider.adapter.js
│   │   ├── profile/
│   │   │   ├── profile.routes.js
│   │   │   ├── profile.controller.js
│   │   │   ├── profile.service.js
│   │   │   ├── profile.repository.js
│   │   │   └── profile.validation.js
│   │   └── health/
│   │       ├── health.routes.js
│   │       └── health.controller.js
│   ├── models/
│   │   ├── User.js
│   │   ├── SaturnFact.js
│   │   ├── Source.js
│   │   └── SourceFactLink.js
│   ├── middleware/
│   │   ├── authenticate.js
│   │   ├── authorize.js
│   │   ├── validate.js
│   │   ├── errorHandler.js
│   │   ├── notFound.js
│   │   └── rateLimit.js
│   ├── shared/
│   │   ├── config/
│   │   │   └── env.js
│   │   ├── errors/
│   │   │   └── AppError.js
│   │   ├── logger/
│   │   │   └── logger.js
│   │   ├── security/
│   │   │   ├── jwt.js
│   │   │   ├── password.js
│   │   │   └── cookies.js
│   │   └── utils/
│   │       ├── pagination.js
│   │       └── response.js
│   ├── database/
│   │   ├── connect.js
│   │   └── indexes.js
│   └── tests/
│       ├── setup.js
│       └── helpers/
├── tests/
│   ├── integration/
│   │   ├── auth.integration.test.js
│   │   ├── saturn.integration.test.js
│   │   ├── sources.integration.test.js
│   │   └── profile.integration.test.js
│   └── unit/
│       ├── auth.service.test.js
│       ├── saturn.service.test.js
│       └── source.service.test.js
├── docs/
│   ├── API_DESIGN.md
│   ├── DATABASE_DESIGN.md
│   ├── SECURITY.md
│   └── LOCAL_SETUP.md
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── package.json
├── vitest.config.js
└── README.md
```

## 6. Backend Folder Responsibilities

### `src/app`

Contains application composition:

- Express app.
- Route registration.
- Server startup.

It should not contain feature business logic.

### `src/features`

Contains feature modules:

- Routes.
- Controllers.
- Services.
- Repositories.
- Validation.

Each feature follows the approved layer direction.

### `src/models`

Contains Mongoose schemas and model-level validation.

### `src/middleware`

Contains cross-cutting request handling:

- Authentication.
- Authorization.
- Validation.
- Error handling.
- Rate limiting.

### `src/shared`

Contains stable cross-feature utilities:

- Configuration.
- Errors.
- Logging.
- Security helpers.
- Response helpers.

### `src/database`

Contains database connection and index setup.

### `tests`

Separates:

- Unit tests for services and utilities.
- Integration tests for API behavior.

## 7. Dependency Direction

Frontend:

```text
pages -> components -> hooks -> services -> API client
```

Backend:

```text
routes -> controllers -> services -> repositories -> models/database
```

Rules:

- Controllers do not query the database.
- Services do not send HTTP responses.
- Repositories do not call external APIs.
- Frontend components do not access database or server secrets.
- Feature modules should not depend on unrelated feature internals.

## 8. Naming Conventions

### Files

- Use lowercase kebab-case for feature folders.
- Use descriptive camel-case file names.
- Use `.test.js` for tests.
- Use `.spec.js` for browser E2E tests.

### Components

- Use PascalCase for React components.
- Use clear names such as `FactPanel`, `SceneControls`, and `SourceDetailPanel`.

### APIs

- Use plural resource names.
- Use stable slugs for public routes.
- Keep endpoint names aligned with the API design.

## 9. Files to Avoid

The initial structure should not include:

- A generic `utils` folder filled with unrelated functions.
- A global `components` folder containing every UI element.
- A `services` folder with cross-feature hidden dependencies.
- Empty future feature folders.
- Enterprise-level domain abstractions.
- A shared monorepo package before two repositories are necessary.

## 10. Documentation Placement

| Document | Repository |
|---|---|
| Frontend setup and design handoff | Frontend repository |
| API contract | Both repositories, with backend as source |
| Database design | Backend repository |
| Security plan | Backend repository |
| Testing strategy | Both repositories |
| Product foundation | Project planning location |

## 11. Docker Placement

The frontend repository contains:

- `Dockerfile`
- Nginx configuration for production serving.

The backend repository contains:

- `Dockerfile`
- `docker-compose.yml` for local API and database services.

Docker does not change the repository strategy or introduce microservices.

---

## Review Checklist

- [x] Separate frontend and backend repositories are defined.
- [x] Feature-based folders match the approved modules.
- [x] Responsibilities for every major folder are clear.
- [x] Dependency direction is explicit.
- [x] Tests and documentation have clear locations.
- [x] Docker files are placed in each repository.
- [x] No unnecessary abstraction or future folders are introduced.

**Status:** Approved.

# COSMOS EXPLORER
## Low-Level Architecture

**Project Name:** Cosmos Explorer  
**Document Type:** Low-Level Architecture  
**Phase:** 1.7 — System Architecture  
**Task:** 1.7.3  
**Version:** 1.0  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Break the approved high-level architecture into practical frontend and backend modules without adding unnecessary abstractions.

**Low-Level Architecture (LLD)** explains:

- Components and modules.
- Routes and controllers.
- Services and repositories.
- Models and utilities.
- Responsibilities.
- Dependencies.
- Data flow.

## 2. LLD Principles

1. Use simplified layers: routes, controllers, services, repositories.
2. Keep controllers thin.
3. Keep business rules in services.
4. Keep database access in repositories.
5. Use local component state and focused hooks on the frontend.
6. Avoid factories, managers, and generic abstractions without a current need.
7. Keep auth and profile separate from the core Saturn journey.

## 3. Frontend Module Map

```mermaid
flowchart TD
    APP[App] --> ROUTER[Router]
    ROUTER --> HOME[Home Feature]
    ROUTER --> SATURN[Saturn Feature]
    ROUTER --> SOURCES[Sources Feature]
    ROUTER --> ABOUT[About Feature]
    ROUTER --> AUTH[Auth Feature]
    ROUTER --> PROFILE[Profile Feature]

    SATURN --> SCENE[Saturn Scene]
    SATURN --> FACTS[Fact Components]
    SATURN --> HOOKS[Saturn Hooks]
    HOOKS --> API[API Client]

    SOURCES --> SOURCE_UI[Source Components]
    SOURCES --> SOURCE_HOOKS[Source Hooks]
    SOURCE_HOOKS --> API

    AUTH --> AUTH_UI[Auth Components]
    AUTH --> AUTH_HOOKS[Auth Hooks]
    AUTH_HOOKS --> API

    PROFILE --> PROFILE_UI[Profile Components]
    PROFILE --> PROFILE_HOOKS[Profile Hooks]
    PROFILE_HOOKS --> API

    API --> SERVER[Backend API]
```

## 4. Frontend Responsibilities

### 4.1 App

**Responsibilities**

- Initialize the application.
- Provide the router.
- Provide shared layout.
- Initialize authentication state when needed.

**Dependencies**

- Router.
- Shared layout.
- Auth hook.

### 4.2 Home Feature

**Responsibilities**

- Render the product introduction.
- Start the Saturn journey.
- Link to Sources and About.

**Dependencies**

- Shared layout.
- Primary button.
- Navigation.

### 4.3 Saturn Feature

**Responsibilities**

- Render the Saturn page.
- Manage active fact.
- Manage source navigation.
- Manage completion and replay.
- Coordinate 3D view state.

**Dependencies**

- `SaturnScene`.
- `FactPanel`.
- `SceneControls`.
- `JourneyNavigation`.
- Saturn API hook.

### 4.4 Saturn Scene

**Responsibilities**

- Render the 3D scene.
- Handle camera controls.
- Reset view state.
- Report loading and rendering errors.

**Dependencies**

- 3D runtime.
- Scene configuration.
- Scene control utilities.

### 4.5 Sources Feature

**Responsibilities**

- Render source list.
- Render source detail.
- Preserve the originating fact.
- Handle source loading and errors.

**Dependencies**

- Source API hook.
- Source components.
- Journey state restoration utility.

### 4.6 Auth Feature

**Responsibilities**

- Render account creation and sign-in forms.
- Validate user input before submission.
- Store the access token safely for the session.
- Provide sign-out behavior.

**Dependencies**

- Auth API hook.
- Shared form components.
- Auth state utility.

### 4.7 Profile Feature

**Responsibilities**

- Render basic profile fields.
- Update name, email, and preferences.
- Handle validation and errors.

**Dependencies**

- Auth state.
- Profile API hook.
- Shared form components.

## 5. Frontend State Design

### Local state

Use local state for:

- Active fact.
- 3D control state.
- Form fields.
- Loading and error states.
- Mobile menu state.

### Focused hooks

Use hooks for:

- Fetching Saturn facts.
- Fetching source metadata.
- Authentication.
- Profile updates.
- Restoring source return state.

### Avoided state approach

Do not introduce a global state library for the MVP unless a concrete shared-state problem appears.

## 6. Backend Module Map

```mermaid
flowchart TD
    ROUTES[Route Modules] --> AUTH_CONTROLLER[Auth Controller]
    ROUTES --> CONTENT_CONTROLLER[Content Controller]
    ROUTES --> SOURCE_CONTROLLER[Source Controller]
    ROUTES --> PROFILE_CONTROLLER[Profile Controller]
    ROUTES --> HEALTH_CONTROLLER[Health Controller]

    AUTH_CONTROLLER --> AUTH_SERVICE[Auth Service]
    CONTENT_CONTROLLER --> CONTENT_SERVICE[Content Service]
    SOURCE_CONTROLLER --> SOURCE_SERVICE[Source Service]
    PROFILE_CONTROLLER --> PROFILE_SERVICE[Profile Service]

    AUTH_SERVICE --> AUTH_REPOSITORY[Auth Repository]
    CONTENT_SERVICE --> CONTENT_REPOSITORY[Content Repository]
    SOURCE_SERVICE --> SOURCE_REPOSITORY[Source Repository]
    PROFILE_SERVICE --> PROFILE_REPOSITORY[Profile Repository]

    SOURCE_SERVICE --> PROVIDER_ADAPTER[External API Adapter]
    PROVIDER_ADAPTER --> CACHE[Source Metadata Cache]

    AUTH_REPOSITORY --> DB[(Database)]
    CONTENT_REPOSITORY --> DB
    SOURCE_REPOSITORY --> DB
    PROFILE_REPOSITORY --> DB
```

## 7. Backend Route Modules

### 7.1 Auth Routes

**Routes**

- Account creation.
- Sign-in.
- Sign-out.
- Current authenticated user.

**Responsibilities**

- Define HTTP methods and paths.
- Apply validation middleware.
- Forward requests to the auth controller.

### 7.2 Saturn Content Routes

**Routes**

- Get approved Saturn facts.
- Get a fact by identifier.

**Responsibilities**

- Return only reviewed content.
- Validate identifiers.
- Apply standard error handling.

### 7.3 Source Routes

**Routes**

- List approved sources.
- Get source detail by identifier.

**Responsibilities**

- Return source metadata.
- Apply external API adapter when needed.
- Return cache status only through internal logs.

### 7.4 Profile Routes

**Routes**

- Get current profile.
- Update allowed profile fields.

**Responsibilities**

- Require authentication.
- Validate allowed fields.
- Prevent unapproved profile updates.

### 7.5 Health Route

**Route**

- Basic health status.

**Responsibilities**

- Confirm that the API process is responsive.
- Avoid exposing sensitive configuration.

## 8. Controller Responsibilities

Controllers should:

- Parse request inputs.
- Apply request-level validation.
- Call one service.
- Map service results to HTTP responses.
- Return standard errors.

Controllers should not:

- Query the database directly.
- Contain complex domain rules.
- Call external APIs directly.
- Build HTML or 3D output.

## 9. Service Responsibilities

### Auth Service

- Validate account input.
- Apply password rules.
- Create credentials.
- Verify credentials.
- Issue JWT access tokens.
- Validate protected requests.

### Content Service

- Return approved Saturn facts.
- Enforce fact order.
- Check review status.
- Attach source relationships.
- Apply content limitations.

### Source Service

- Validate source identifiers.
- Return source metadata.
- Normalize external provider responses.
- Apply source cache policy.
- Return source limitations.

### Profile Service

- Validate allowed fields.
- Update name, email, and preferences.
- Prevent unauthorized changes.
- Return safe profile data.

## 10. Repository Responsibilities

Repositories should:

- Perform database reads and writes.
- Map database records to application models.
- Apply basic query constraints.
- Keep database-specific code in one place.

Repositories should not:

- Apply UI rules.
- Issue HTTP responses.
- Call external APIs.
- Contain authentication policy.

## 11. Models

The initial models are:

- `User`.
- `Profile`.
- `SaturnFact`.
- `Source`.
- `SourceFactRelationship`.
- `ReviewMetadata`.

Detailed fields and validation belong to the database design task.

## 12. Utilities and Shared Modules

The MVP may use focused utilities for:

- Error formatting.
- Request validation.
- JWT verification.
- Password hashing.
- Date and source review formatting.
- API response normalization.
- Logging.
- Environment configuration.

Do not create generic "common" modules that collect unrelated logic.

## 13. Data Flow Examples

### Saturn content request

```mermaid
sequenceDiagram
    participant Router
    participant Controller
    participant Service
    participant Repository
    participant DB

    Router->>Controller: GET /saturn/facts
    Controller->>Service: getApprovedFacts()
    Service->>Repository: findReviewedFacts()
    Repository->>DB: Query approved facts
    DB-->>Repository: Return records
    Repository-->>Service: Return models
    Service-->>Controller: Return normalized facts
    Controller-->>Router: 200 JSON response
```

### Profile update

```mermaid
sequenceDiagram
    participant Router
    participant Controller
    participant AuthService
    participant ProfileService
    participant Repository
    participant DB

    Router->>Controller: PATCH /profile
    Controller->>AuthService: validateJWT()
    AuthService-->>Controller: User identity
    Controller->>ProfileService: updateAllowedFields()
    ProfileService->>Repository: updateProfile()
    Repository->>DB: Update allowed fields
    DB-->>Repository: Confirm update
    Repository-->>ProfileService: Return profile
    ProfileService-->>Controller: Return safe profile
    Controller-->>Router: 200 JSON response
```

## 14. Dependencies

| Module | Allowed dependencies |
|---|---|
| Routes | Controllers and middleware |
| Controllers | Services and request DTOs |
| Services | Repositories, adapters, and utilities |
| Repositories | Models and database client |
| Auth service | Auth repository and security utilities |
| Source service | Source repository and external API adapter |
| Frontend feature | Feature components, hooks, and shared API client |
| 3D scene | 3D runtime and scene configuration |

Forbidden dependencies:

- Controllers directly accessing repositories.
- Frontend components directly accessing the database.
- Services directly sending HTTP responses.
- 3D components directly calling external APIs.

## 15. Error Flow

All errors should pass through a standard error layer:

1. A service or repository detects an error.
2. It throws a typed application error.
3. The controller maps it to a safe response.
4. The frontend renders the appropriate loading or error state.
5. The system logs operational details without exposing secrets.

## 16. LLD Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Too many abstractions | Development slows and code becomes difficult to follow | Use only routes, controllers, services, and repositories |
| Controllers contain business rules | Inconsistent behavior | Move rules into services |
| Repositories expose database details | Coupling increases | Return application models |
| Frontend global state grows | Unnecessary complexity | Use local state and focused hooks |
| Auth is coupled to Saturn | Core journey may be blocked | Keep auth optional and isolated |

---

## Review Checklist

- [x] Frontend and backend modules have clear responsibilities.
- [x] Routes, controllers, services, and repositories are defined.
- [x] Models and utilities are limited to actual needs.
- [x] Dependencies follow one clear direction.
- [x] Data flows are practical and understandable.
- [x] Auth and profile remain isolated from the core journey.
- [x] The LLD avoids unnecessary abstractions.

**Status:** Approved.

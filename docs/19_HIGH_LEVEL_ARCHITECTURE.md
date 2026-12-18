# COSMOS EXPLORER
## High-Level Architecture

**Project Name:** Cosmos Explorer  
**Document Type:** High-Level Architecture  
**Phase:** 1.7 — System Architecture  
**Task:** 1.7.2  
**Version:** 1.0  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Define the overall Cosmos Explorer system and how its main components communicate.

The High-Level Architecture (HLD) describes:

- Frontend responsibilities.
- Backend responsibilities.
- API boundaries.
- Database responsibilities.
- Authentication.
- External astronomy API integration.
- 3D visualization.
- Major data flows.
- Future integration boundaries.

It does not define internal classes or database fields; those belong to the LLD and database design tasks.

## 2. Architecture Summary

Cosmos Explorer uses a **single frontend application**, a **single modular backend API**, and a **single database**.

```mermaid
flowchart LR
    USER[User] --> WEB[React Web Application]
    WEB --> API[Backend API]
    API --> AUTH[Authentication Module]
    API --> CONTENT[Saturn Content Module]
    API --> SOURCES[Sources Module]
    API --> PROFILE[Profile Module]
    AUTH --> DB[(Database)]
    CONTENT --> DB
    SOURCES --> DB
    PROFILE --> DB
    API --> PROVIDER[External Astronomy API]
    PROVIDER --> API
    WEB --> THREE[3D Visualization Layer]
    THREE --> WEB
```

The architecture is intentionally simple:

- One deployable frontend.
- One deployable backend.
- One database.
- Feature modules inside the backend.
- No microservices.
- No AI, ML, or robotics runtime in the MVP.

## 3. Architecture Principles

1. Keep the core Saturn journey independent from authentication.
2. Keep all database access behind the backend API.
3. Keep external API calls behind the backend.
4. Keep 3D rendering in the browser.
5. Keep source and content metadata validated.
6. Keep authentication and profile features P1.
7. Avoid adding future modules to the runtime architecture.

## 4. Component Responsibilities

### 4.1 React Web Application

**Responsibility:** User interface and browser-side interaction.

It handles:

- Routes: `/`, `/saturn`, `/sources`, `/sources/:sourceId`, `/about`.
- Saturn 3D rendering.
- Guided fact navigation.
- Source detail navigation.
- Authentication forms.
- Basic profile preferences.
- Loading, empty, and error states.
- Responsive and accessible behavior.

It does not:

- Access database credentials.
- Call the external astronomy API directly.
- Store secret keys.
- Decide scientific accuracy.

### 4.2 3D Visualization Layer

**Responsibility:** Render and control the simplified Saturn representation.

It handles:

- Saturn scene rendering.
- Camera controls.
- Rotate, zoom, and reset.
- Scene loading and failure states.
- Accessible textual description.

It receives approved visual metadata from the frontend but does not obtain raw database access.

### 4.3 Backend API

**Responsibility:** Validate requests, apply application rules, and coordinate modules.

It handles:

- HTTP routing.
- Request validation.
- Authentication checks.
- Content retrieval.
- Source metadata retrieval.
- External API proxying.
- Error responses.
- Logging.

It is a modular monolith rather than a collection of microservices.

### 4.4 Authentication Module

**Responsibility:** Create accounts, authenticate users, issue tokens, and protect profile routes.

The MVP uses **JWT access tokens**.

It handles:

- Account creation.
- Sign-in.
- Sign-out behavior.
- Token validation.
- Protected profile operations.
- Password-related security rules.

Authentication must not block the core Saturn journey.

### 4.5 Saturn Content Module

**Responsibility:** Provide approved Saturn facts and learning metadata.

It handles:

- Guided fact order.
- Fact title and explanation.
- Source relationship.
- Review status.
- Known limitations.

It should return only reviewed content.

### 4.6 Sources Module

**Responsibility:** Provide source metadata and source verification context.

It handles:

- Source organization.
- Source title and date.
- Relevant fact.
- Relevance explanation.
- External URL.
- Review status.
- Limitations.

### 4.7 Profile Module

**Responsibility:** Manage basic user profile fields.

The initial profile contains only:

- Name.
- Email.
- Preferences.

It does not manage saved discoveries or learning progress in the MVP.

### 4.8 Database

**Responsibility:** Persist approved application records.

The MVP database stores:

- Source and content metadata.
- Review status and dates.
- Source-to-fact relationships.
- Authentication records.
- Basic profile fields.

It does not store:

- 3D models or scene code.
- Saved discoveries.
- AI or ML records.
- Robotics simulation state.

### 4.9 External Astronomy API

**Responsibility:** Supply read-only source or astronomy metadata when available.

The backend acts as a proxy:

- Applies request validation.
- Controls rate limits.
- Handles provider errors.
- Applies a source metadata cache.
- Returns normalized response data.

The frontend does not call the provider directly.

## 5. High-Level Component Diagram

```mermaid
flowchart TB
    subgraph Browser[Client]
        ROUTER[Route and Page Layer]
        UI[UI Components]
        STATE[Journey and Auth State]
        API_CLIENT[API Client]
        SCENE[3D Visualization Layer]
    end

    subgraph Server[Modular Backend]
        GATEWAY[API Routes and Validation]
        AUTH[Authentication Module]
        CONTENT[Saturn Content Module]
        SOURCES[Sources Module]
        PROFILE[Profile Module]
        PROVIDER_ADAPTER[External API Adapter]
        CACHE[Source Metadata Cache]
    end

    subgraph Data[Data]
        DB[(Database)]
    end

    subgraph External[External Provider]
        ASTRO_API[Read-only Astronomy API]
    end

    ROUTER --> UI
    UI --> STATE
    STATE --> API_CLIENT
    UI --> SCENE
    API_CLIENT --> GATEWAY
    GATEWAY --> AUTH
    GATEWAY --> CONTENT
    GATEWAY --> SOURCES
    GATEWAY --> PROFILE
    GATEWAY --> PROVIDER_ADAPTER
    PROVIDER_ADAPTER --> CACHE
    PROVIDER_ADAPTER --> ASTRO_API
    AUTH --> DB
    CONTENT --> DB
    SOURCES --> DB
    PROFILE --> DB
```

## 6. Main Data Flows

### 6.1 Saturn Journey Load

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API
    participant Content
    participant Database

    User->>Frontend: Opens /saturn
    Frontend->>API: GET approved Saturn content
    API->>Content: Validate and request content
    Content->>Database: Read reviewed facts and limitations
    Database-->>Content: Return records
    Content-->>API: Return normalized content
    API-->>Frontend: Return JSON
    Frontend-->>User: Render 3D scene and guided facts
```

### 6.2 Source Verification

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API
    participant Sources
    participant Database

    User->>Frontend: Selects View Source
    Frontend->>API: GET source by identifier
    API->>Sources: Validate request
    Sources->>Database: Read source metadata
    Database-->>Sources: Return source record
    Sources-->>API: Return normalized source
    API-->>Frontend: Return JSON
    Frontend-->>User: Show source detail
    User->>Frontend: Returns to current fact
    Frontend-->>User: Restore exact fact and 3D state
```

### 6.3 External API Proxy

```mermaid
sequenceDiagram
    participant API
    participant Adapter
    participant Cache
    participant Provider

    API->>Adapter: Request source metadata
    Adapter->>Cache: Check source metadata cache
    alt Cache hit
        Cache-->>Adapter: Return cached metadata
    else Cache miss
        Adapter->>Provider: Request read-only metadata
        Provider-->>Adapter: Return provider response
        Adapter->>Cache: Store normalized metadata
    end
    Adapter-->>API: Return normalized response
```

The cache is limited to source metadata. It does not cache user profile or authentication data.

### 6.4 Authentication and Profile

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API
    participant Auth
    participant Database

    User->>Frontend: Creates account or signs in
    Frontend->>API: Submit credentials
    API->>Auth: Validate credentials
    Auth->>Database: Read or create account
    Database-->>Auth: Return account result
    Auth-->>API: Return JWT access token
    API-->>Frontend: Return token and basic profile
    Frontend-->>User: Return to prior page

    User->>Frontend: Updates profile
    Frontend->>API: Send token and profile changes
    API->>Auth: Validate JWT
    Auth->>Database: Update allowed profile fields
    Database-->>Auth: Confirm update
    Auth-->>API: Return updated profile
    API-->>Frontend: Update profile UI
```

Authentication and profile operations must not block the core Saturn journey.

## 7. Trust Boundaries

### Browser boundary

The browser contains:

- UI state.
- Journey state.
- JWT access token.
- Non-sensitive display data.

The browser must not contain:

- Database credentials.
- Provider API keys.
- Server secrets.
- Passwords in persistent storage.

### Backend boundary

The backend contains:

- Secret configuration.
- Authentication validation.
- Database access.
- External API credentials.
- Source and content validation rules.

### Database boundary

The database contains:

- Authentication records.
- Basic profile fields.
- Source/content metadata.

It must not expose direct public access.

## 8. Failure Handling

| Failure | User-visible behavior | System behavior |
|---|---|---|
| Saturn content unavailable | Show clear error and retry | Return safe API error |
| 3D rendering fails | Keep facts available | Preserve journey state |
| Source unavailable | Show source unavailable state | Retry or return safely |
| External API unavailable | Use reviewed fallback metadata if approved | Log provider failure |
| Authentication fails | Show validation or sign-in error | Do not expose internal reason |
| Database unavailable | Show generic retry state | Log operational error |
| Invalid route | Show 404 page | Keep Home and Saturn available |

No failure should show technical stack details to the user.

## 9. External Integration Boundary

The external astronomy API is:

- Read-only.
- Called through the backend.
- Rate-limited.
- Cached only for source metadata.
- Normalized before reaching the frontend.
- Reviewed before replacing approved content.

The frontend must not depend on provider availability for the core guided journey if approved fallback metadata exists.

## 10. Future Boundaries

The architecture should allow later addition of:

- Deep-space and mission modules.
- AI assistant and RAG.
- ML model APIs.
- Robotics simulation services.
- Saved discoveries and learning progress.
- Admin and content management.

These features must not be implemented in the MVP and should not create runtime dependencies until approved.

---

## Review Checklist

- [x] The frontend, backend, database, API, 3D, and external API responsibilities are clear.
- [x] Authentication and profile are P1 and do not block the core journey.
- [x] JWT access tokens are represented at a high level.
- [x] External API calls are proxied through the backend.
- [x] Source metadata caching is limited to approved metadata.
- [x] Data flows and trust boundaries are visible.
- [x] Failure handling is defined.
- [x] Future features are not introduced into the MVP runtime.

**Status:** Approved.

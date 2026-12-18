# COSMOS EXPLORER
## Architecture Fundamentals

**Project Name:** Cosmos Explorer  
**Document Type:** Architecture Fundamentals  
**Phase:** 1.7 — System Architecture  
**Task:** 1.7.1  
**Version:** 1.0  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Understand the basic software architecture concepts needed to design Cosmos Explorer without introducing unnecessary complexity.

**Software architecture** is the high-level plan for:

- Which parts of the system exist.
- What each part is responsible for.
- How parts communicate.
- Where data is stored.
- How changes and failures are handled.

Architecture is not a list of technologies. It is a set of responsibilities and relationships.

## 2. Approved MVP Architecture Direction

The approved direction is:

- **Frontend:** interactive React application.
- **Backend:** lightweight API server for validated content and source metadata.
- **Database:** stores only approved source/content metadata.
- **Architecture style:** feature-based modules.
- **MVP scope:** unchanged; no accounts, saved discoveries, AI, ML, or robotics.

The full stack is included for learning, but it must not create new product features.

## 3. Frontend Architecture

The **frontend** is the code that runs in the user's browser.

It is responsible for:

- Rendering pages.
- Managing navigation.
- Rendering the Saturn 3D scene.
- Handling 3D controls.
- Showing guided facts.
- Opening source detail.
- Managing loading, empty, and error states.
- Supporting keyboard and screen-reader interaction.

For Cosmos Explorer, the frontend is the experience users see and interact with.

### Frontend boundary

The frontend should not:

- Decide whether a scientific fact is accurate.
- Directly access database credentials.
- Store sensitive API keys.
- Duplicate source validation logic.

It should consume approved content through the backend API.

## 4. Backend Architecture

The **backend** is server-side code that handles rules and data access.

It is responsible for:

- Exposing approved APIs.
- Validating requests.
- Returning source and content metadata.
- Applying source-review rules.
- Handling errors consistently.
- Protecting environment variables and credentials.
- Logging relevant operational events.

For the MVP, the backend is intentionally small.

### Backend boundary

The backend should not:

- Own the 3D rendering.
- Implement accounts or profiles.
- Add analytics beyond approved events.
- Create unvalidated astronomy content.
- Become a general-purpose CMS.

## 5. Database Architecture

A **database** stores structured information so it can be retrieved and updated reliably.

For the MVP, the database stores only:

- Validated source metadata.
- Approved Saturn content metadata.
- Source-to-fact relationships.
- Review status and review date.
- Known limitations or context.

The database should not store:

- User accounts.
- Saved discoveries.
- Personal profiles.
- Unapproved AI or ML data.
- Sensitive user behavior.

### Database boundary

The database supports content maintenance. It does not control the frontend's 3D rendering.

## 6. Client-Server Model

The **client-server model** describes two sides of communication:

- **Client:** the browser frontend.
- **Server:** the backend API.

The flow is:

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Database

    User->>Frontend: Opens Saturn page
    Frontend->>Backend: Request approved Saturn content
    Backend->>Database: Read validated content and source metadata
    Database-->>Backend: Return approved records
    Backend-->>Frontend: Return JSON response
    Frontend-->>User: Render 3D view and guided facts
```

The client asks for information. The server validates and returns it. The database provides structured storage.

## 7. API Communication

An **API** is a defined way for software components to communicate.

For Cosmos Explorer, the frontend uses API responses to receive:

- Saturn fact metadata.
- Source references.
- Source relevance.
- Review status.
- Known limitations.

The API should:

- Return predictable JSON.
- Validate input.
- Use meaningful HTTP status codes.
- Return safe error messages.
- Avoid exposing internal implementation details.

The exact endpoints will be designed in Task 1.7.5.

## 8. Monolithic versus Microservices

### Monolithic architecture

A **monolith** places multiple responsibilities in one deployable application.

For a small team, a monolith can be:

- Easier to understand.
- Easier to test.
- Easier to deploy.
- Less operationally complex.

### Microservices architecture

**Microservices** split responsibilities into multiple independently deployed services.

They can support:

- Independent scaling.
- Independent teams.
- Specialized technologies.

They also introduce:

- More deployment complexity.
- More network failures.
- More monitoring requirements.
- More configuration.

### Cosmos Explorer decision

The MVP should use a **modular monolith**, not microservices.

The backend may have feature modules, but it remains one deployable application.

```mermaid
flowchart LR
    FRONTEND[React Frontend] --> API[Backend API]
    API --> CONTENT[Content Module]
    API --> SOURCES[Sources Module]
    API --> HEALTH[Health Module]
    CONTENT --> DB[(Database)]
    SOURCES --> DB
```

## 9. Feature-Based Modules

**Feature-based modules** organize code around user capabilities rather than only technical folders.

For the MVP:

- `saturn` owns the Saturn experience and guided facts.
- `sources` owns source metadata and source-detail behavior.
- `about` owns project and methodology content.
- `shared` owns common UI and utilities.
- `api` owns frontend request handling.

This structure supports clarity without creating a large enterprise architecture.

## 10. Layered Responsibilities

A **layer** is a group of code with one main responsibility.

The MVP should use simple layers:

| Layer | Responsibility |
|---|---|
| UI | Render pages and components |
| State | Manage journey and interaction state |
| Services | Call backend APIs |
| Controllers | Handle HTTP requests |
| Services or domain logic | Apply validation and rules |
| Models | Represent database records |
| Data access | Read and write approved records |

The goal is separation, not a large number of abstract classes.

## 11. Data Flow

### Saturn page flow

```mermaid
flowchart TD
    USER[User] --> UI[Saturn Page]
    UI --> STATE[Journey State]
    UI --> API[Frontend API Service]
    API --> SERVER[Backend API]
    SERVER --> VALIDATION[Request Validation]
    VALIDATION --> CONTENT[Content Service]
    CONTENT --> DB[(Database)]
    DB --> CONTENT
    CONTENT --> SERVER
    SERVER --> API
    API --> UI
    UI --> USER
```

### Source detail flow

```mermaid
flowchart TD
    FACT[Guided Fact] --> LINK[Source Link]
    LINK --> SOURCE_PAGE[Source Detail Page]
    SOURCE_PAGE --> API[Frontend API Service]
    API --> SERVER[Backend API]
    SERVER --> SOURCE_SERVICE[Source Service]
    SOURCE_SERVICE --> DB[(Database)]
    DB --> SOURCE_SERVICE
    SOURCE_SERVICE --> SERVER
    SERVER --> SOURCE_PAGE
    SOURCE_PAGE --> RETURN[Return to Exact Fact]
```

## 12. Scalability

**Scalability** means the system can handle growth without becoming unreliable or difficult to change.

For the MVP, scalability means:

- Clear module boundaries.
- Predictable API responses.
- Indexed database fields where needed.
- Simple caching where justified.
- No unnecessary service separation.
- A clean path for future features.

It does not mean building a globally distributed system before users exist.

## 13. Architecture Trade-offs

| Decision | Benefit | Cost |
|---|---|---|
| Full stack | Supports learning and future integration | More setup and deployment work |
| Modular monolith | Simple and maintainable | Less independent scaling |
| Database for source metadata | Structured content maintenance | Additional setup and data-management work |
| Feature-based modules | Clear ownership | Requires consistent folder discipline |
| No accounts in MVP | Smaller security and data scope | No personalized features |
| No microservices | Lower operational complexity | Less independent service scaling |

## 14. Architecture Principles

1. Use the simplest architecture that satisfies approved requirements.
2. Keep the MVP scope independent from the architecture's learning goals.
3. Separate frontend, backend, and database responsibilities.
4. Validate all incoming requests.
5. Do not expose database or environment details to the frontend.
6. Keep source and content rules in the backend.
7. Use feature modules rather than unnecessary abstractions.
8. Design for future expansion without pre-building every future feature.

## 15. Architecture Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Full stack becomes overengineered | MVP takes too long | Keep one backend and one database |
| Database stores unnecessary data | Privacy and maintenance risk | Limit it to source/content metadata |
| Frontend calls database directly | Security risk | Use backend APIs only |
| Modules become tightly coupled | Harder maintenance | Define clear interfaces |
| Microservices are introduced early | Operational complexity | Use a modular monolith |

---

## Review Checklist

- [x] Frontend, backend, database, API, and client-server concepts are explained.
- [x] The MVP architecture uses a modular monolith.
- [x] Full-stack learning is kept separate from MVP feature scope.
- [x] The database is limited to source/content metadata.
- [x] Data flows are clear.
- [x] Monolith versus microservices trade-offs are understood.
- [x] The architecture avoids unnecessary complexity.

**Status:** Approved.

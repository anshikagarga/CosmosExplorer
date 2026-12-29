# Cosmos Explorer — Master Product Design & Engineering Planning

**Document type:** Living, centralized project-planning source of truth  
**Current status:** Phase 2 planning substantially recorded; no feature should be described as implemented unless verified in the repository/release evidence.  
**Repository:** `anshikagarga/CosmosExplorer`

> **Source hierarchy**
>
> 1. Explicit decisions approved in this conversation history have priority over older roadmap text or product documents.
> 2. Existing workspace documents reflect earlier Phase 0/Phase 1 planning, including an older Saturn-first MVP hypothesis. Those documents must be reconciled rather than silently overwritten.
> 3. A “planned” or “future” label is not implementation evidence.
> 4. This master document records recommendations and unresolved questions separately from approved decisions.

---

## Section 1 — Project Overview

### Project vision

Cosmos Explorer is an immersive, scientifically grounded space-exploration platform that allows users to discover and interact with the universe through interactive 3D visualizations, authentic astronomical data, real mission information where applicable, structured learning and AI-guided learning.

Project direction:

- Interactive 3D universe and Solar System exploration.
- Planet and celestial-object information.
- Learning Hub and astronomy lessons.
- AI-powered Space Guide named COSMO.
- Advanced/future: missions, Deep Space, galaxy/nebula/black-hole experiences, Mars Rover, Data Lab and ML experiments.

Where true scale, distance or orbital representation is technically impractical, the platform must clearly disclose scale adjustments, approximations and simplified representations.

### Problem statement

Astronomy information is often scattered and complex, and text-heavy sources can make universe scale and relationships difficult to visualize. Cosmos Explorer should make space learning understandable, explorable and scientifically verifiable.

### Project goals

1. **Learn:** make astronomy understandable.
2. **Explore:** create an immersive, scientifically grounded experience.
3. **Experiment:** connect space exploration with data science, AI and simulations. This is a future/advanced direction and must not be presented as implemented MVP functionality.

### Target audience

Astronomy/space enthusiasts and beginner students are equal primary audiences.

- **Astronomy/space enthusiasts:** deeper exploration, scientific information and celestial discoveries.
- **Beginner students:** simple explanations and interactive, structured learning.
- **Curious general users:** secondary audience using casual discovery and quick learning.

Educators remain important but are lower MVP priority.

### Core value proposition

One accessible platform connecting:

- exploration,
- scientific source/data context,
- structured learning,
- and an astronomy-limited conversational guide.

Beginners receive clear explanations by default, while enthusiasts can access deeper scientific detail.

### MVP scope

The approved later-conversation MVP core is:

1. Home/landing experience.
2. Solar System 3D exploration.
3. Planet/celestial-object detail pages.
4. Learning Hub.
5. COSMO text AI Guide.

Approved additional MVP capabilities:

- astronomical data/API integration and basic search/navigation;
- guest-first public access;
- email/password accounts;
- Profile;
- Account Settings;
- Saved Discoveries;
- Learning Progress;
- quizzes and quiz results;
- About, Contact, Help/FAQ, Privacy, Terms and 404/Search supporting experiences.

Authentication and personalization are additional MVP capabilities rather than a replacement for the five core user-facing features.

### Future scope

Advanced/future items include:

- full mission catalogue/research pages;
- Deep Space/Galaxy/Nebula/Black Hole exploration;
- full Space Data Lab;
- Mars Rover;
- ML experiments;
- COSMO voice;
- 3D AI robot companion;
- advanced AI research.

Dedicated mission/deep-space pages must not become MVP features merely because saved-item or catalogue support is planned.

---

## Section 2 — Approved Product Decisions

### Audience and experience

- Astronomy/space enthusiasts and beginner students receive equal primary-audience priority.
- Curious general users are secondary.
- Navigation must be intuitive.
- Beginners must not require prior astronomy knowledge.
- Essential exploration and learning content must remain accessible without interacting with 3D objects.
- One shared interface should support beginner-friendly explanations and optional deeper scientific details.

### Guest-first public experience

- Guests can explore public Solar System/object content, Learning Hub content and COSMO within supported limits.
- Registration is not required for core public exploration.
- Account/personalization features may be offered when users need persistence.
- A guest attempting protected account features should be prompted to login/register.

### Registered-user features

Approved for MVP scope:

- email/password registration and login;
- protected Profile;
- protected Account Settings;
- protected Saved Discoveries;
- protected Learning Progress;
- account persistence and deletion/privacy controls.

Guest temporary saving policy: **Pending Decision**.

### Authentication

- Email/password authentication is in MVP.
- Server-managed session cookies are the recommended MVP session strategy.
- Google Sign-In is deferred.
- Secure protected-route behavior is required both in frontend and backend.

### Scientific integrity

- No invented scientific data or mission information.
- Every scientific data point should have an identifiable source and relevant date/timestamp.
- Curated, API-based and live data must be distinguished.
- Not every astronomical fact requires a live API.
- Actual scientific values must be distinguished from illustrative visualizations.
- Orbital, size and distance approximations must be disclosed.
- Simulated/illustrative content must not be presented as real astronomical observations.
- Adjusted 3D scales must be clearly disclosed.
- Source/API failures must have explicit loading, unavailable and fallback states.
- Planned and future features must not be advertised as completed.

### Design direction

- **Theme:** Premium Cinematic Deep Space.
- **Interface qualities:** immersive, cinematic, scientific, futuristic, clean, premium, beginner-friendly, responsive and accessible.
- Glow, gradients and glassmorphism should remain restrained.
- Approved palette:
  - Deep Space `#050816`
  - Nebula Navy `#0B1026`
  - Cosmic Panel `#111A35`
  - Elevated Panel `#182442`
  - Primary Text `#F4F7FF`
  - Secondary Text `#A8B4D0`
  - Muted Text `#7584A5`
  - Nebula Purple `#8B7CFF`
  - Cosmic Cyan `#45C8E8`
  - Stellar Gold `#F4B860`
  - Nebula Pink `#FF7896`
- Typography:
  - Space Grotesk headings.
  - Inter body.
  - IBM Plex Mono scientific labels/data.
- 4px spacing base: 4, 8, 12, 16, 24, 32, 48, 64.
- 12px control radius and 16px card radius.
- Desktop navbar 72px.
- Desktop container 1280px max with 32px gutters.
- Breakpoints: mobile 0–639, tablet 640–1023, desktop 1024+.
- Motion: 200–350ms, reduced-motion supported.
- WCAG 2.1 AA target.

### COSMO

- COSMO is accessible to guests.
- COSMO answers astronomy questions within supported scope.
- Uses approved scientific sources.
- Provides source references for factual claims.
- Communicates uncertainty.
- Must not invent astronomical facts or mission information.
- Shows an appropriate fallback when reliable information is unavailable.
- Text chat is MVP.
- Voice and robot companion are deferred.
- An optional non-animated 2D avatar is allowed if not presented as an implemented 3D feature.
- COSMO is a conversational learning companion, not an unrestricted general-purpose chatbot.

### 3D

- Desktop 3D with mobile fallback.
- Static/low-poly/2D fallback is acceptable.
- Live 3D mobile only on capable devices.
- 45–60 fps desktop target with adaptive quality.
- Compressed local textures and CDN/local fallback.
- Three.js owns interactive scene composition, procedural objects and controls.
- Blender is appropriate for custom spacecraft/robots/terrain/special assets, not assumed required for every planet.

### Architecture

- REST/Express Node backend.
- MongoDB primary data store.
- Managed Redis optional.
- Static SPA/CDN frontend plus API backend.
- Containerized Express API.
- Server-managed session/cookie auth.
- COSMO RAG can be in-process for MVP.
- Future Data Lab as a separate Python/service direction, not assumed implemented.

### Scope reconciliation notice

Existing workspace documents contain an earlier Saturn-only/12-week MVP hypothesis and describe saved discoveries, AI and broader exploration as future in many places. Later approved conversations define a broader Solar System/planet/learning/COSMO MVP plus additional account, quizzes and progress capabilities.

Until a formal scope reconciliation is approved, this master document should be treated as the later planning baseline for the requested Phase 2 work, while the Saturn-first workspace documents remain historical/earlier planning artifacts and must not silently override later decisions.

---

## Section 3 — Phase-wise Roadmap

| Task ID | Task name | Objective | Status | Dependencies |
|---|---|---|---|---|
| 0 | Existing foundation | Preserve completed Phase 0 work and existing workspace | Approved/historical | — |
| 1.1 | Product Foundation | Define vision, goals, audience, MVP and scope | Approved; document reconciliation pending | 0 |
| 2.1 | Product Foundation | PRD and product requirements | Approved in conversation | 1.1 |
| 2.2 | Personas & Journeys | Personas and key journeys | Approved | 2.1 |
| 2.3 | Sitemap & Routes | Pages, hierarchy, routes and access | Approved, with scope reconciliation pending | 2.2 |
| 2.4 | Design System | Visual, component and accessibility system | Approved | 2.3 |
| 2.5 | Page Specifications | Exact MVP/support page behavior | In progress/partially approved | 2.4 |
| 2.5A | Account Feature Specifications | Saved Discoveries, profile, progress, auth | In progress/partially approved | 2.5 |
| 2.5B | Supporting Page Specifications | About, Contact, Help, Privacy, Terms | In progress/partially approved | 2.5 |
| 2.5C | MVP Wireframes | Desktop/tablet/mobile wireframes | Approved in historical conversation numbering; canonical numbering pending | 2.5 |
| 2.6 | Technical Architecture Planning | Backend, database, API, system/deployment planning | Approved in conversation as later 2.11; canonical numbering pending | 2.5 |
| 2.7 | 3D Experience Planning | Home/Solar System/planet/future scenes | Approved in conversation | 2.5, 2.6 |
| 2.8 | Backend & Database Planning | Collections, APIs, auth, external data/security | Approved; documentation review paused | 2.6 |
| 2.9 | Data Science & ML Planning | Advanced/future Data Lab plan | Started/advanced scope | 2.8 |
| 2.10 | COSMO AI Architecture | RAG/citations/safety/future robot scope | In progress/major baseline approved | 2.8 |
| 2.11 | Complete System Architecture | Frontend/backend/deployment diagrams | Approved flow; canonical numbering conflict | 2.8, 2.10 |
| 2.12 | Final Development Plan | Dependency sequence and completion report | Approved in conversation | 2.1–2.11 |
| 3 | MVP Implementation | Build and validate MVP | Not started/pending | 2.12 |

---

## Section 4 — Phase 2: Product Design & Engineering Planning

### Task 2.1 — Product Foundation

- **Status:** Approved.
- **Objective:** create PRD foundation and MVP boundaries.
- **Final decisions:** vision, problem, goals, equal primary audiences, core needs, scientific integrity and success criteria.
- **Dependencies:** Phase 0 preservation.

### Task 2.2 — User Personas & Journeys

- **Status:** Approved.
- **Personas:** Alex (astronomy enthusiast), Maya (beginner student), Jordan (curious general user).
- **Approved journey themes:** first-time visitor, Solar System explorer, planet information seeker, advanced future mission research, astronomy learner, advanced future Data Lab, COSMO and registered user.
- **Dependencies:** 2.1.

### Task 2.3 — Sitemap & Routes

- **Status:** Approved with scope reconciliation required.
- **MVP public routes include:** `/`, `/explore`, `/explore/solar-system`, `/explore/planets/:planetId`, `/search`, `/learn`, `/learn/topics/:topicId`, `/cosmo`, supporting pages.
- **MVP account routes:** `/register`, `/login`, `/forgot-password`, `/reset-password`, `/account/profile`, `/account/saved`, `/account/progress`, `/account/settings`.
- **Search:** MVP public search over available MVP content.
- **Future:** Missions, Deep Space, Data Lab and advanced research should not appear as active MVP routes unless separately approved and implemented.
- **Dependencies:** 2.2.

### Task 2.4 — Design System

- **Status:** Approved.
- **Dependencies:** 2.3.
- **Requirements:** exact palette, typography hierarchy, spacing, radii, layout, components, states, motion and accessibility.

### Task 2.5 — Page Specifications

**Status:** In progress; many page baselines have been approved in conversation.

Approved/recorded major baselines:

- Home, Explore/Solar System, Planet Detail, Learning Hub, Lesson Detail, COSMO, account and supporting-page baselines.
- Saved Discoveries and Learning Progress are MVP account features.
- Quizzes and quiz results were later approved as MVP scope additions.
- Dedicated missions should not appear/act as MVP merely because saved-item or search models support future entries.

Canonical task-numbering conflict:

- In later master-prompt structure, 2.5C is wireframes and 2.6 is Technical Architecture.
- In the earlier conversation, 2.6 was used for Wireframes and later tasks shifted 2.7 onward.
- This master preserves both references; canonicalization is a **Pending Decision**.

### Task 2.5A — Account Feature Specifications

See Section 5.

### Task 2.5B — Supporting Page Specifications

- **Status:** In progress/approved baselines.
- **Pages:** About, Contact, Help/FAQ, Privacy, Terms, Search, 404.
- **Legal text:** product structure is not legal advice and final Privacy/Terms should receive qualified jurisdictional review.

### Task 2.5C — MVP Wireframes

- **Status:** Approved baselines in historical conversation numbering.
- **Coverage:** Home, Explore/Solar System, Planet Detail, Learning Hub, COSMO, Saved Discoveries, Learning Progress, Profile/Settings, auth, Search/404 and supporting-page baselines.
- **Canonical task ID:** Pending Decision.

### Task 2.6 — Technical Architecture Planning

- **Status:** Architecture decisions recorded; canonical task-numbering reconciliation pending.
- **Dependencies:** 2.5.

---

## Section 5 — Task 2.5A: Account Feature Specifications

### Saved Discoveries

#### Approved scope

Saved Discoveries supports both:

1. astronomical objects; and
2. learning resources.

Broad saved-item model:

- planets;
- natural satellites;
- stars;
- galaxies;
- deep-space objects;
- space missions;
- lessons;
- topics.

Approved boundaries:

1. An item is saveable only when its detail/content route exists in the MVP.
2. Future catalogue entries must not create broken links or imply MVP availability.
3. Missions/deep-space entries do not automatically become MVP features.
4. Saved Discoveries represents what the user wants to explore later.
5. Learning Progress represents actual learning activity.
6. Include empty state, category filters, type labels, direct navigation, remove action with confirmation or undo, and guest save prompt.

**Guest temporary-saving policy:** Pending approval.

### User Profile

- Account-managed profile and permitted preference fields.
- Protected account route.
- Sensitive account operations and destructive actions separated and confirmed.
- Profile behavior should not imply functionality not yet implemented.

### Learning Progress

Approved baseline:

- tracks lessons, topics and quiz results;
- resume returns to the last viewed section, falling back to lesson start;
- lesson completion may occur at lesson end or by explicit “Mark complete”;
- account-persisted;
- guest persistence requires sign-in/account behavior.
- Saved Discoveries is not counted or displayed as Learning Progress.

Quiz scope: quizzes and quiz results were approved for MVP, subject to their own page and content specifications.

### Authentication

- Email/password MVP.
- Server-managed session cookies recommended.
- Google Sign-In deferred.
- Guests can use core public features.
- Protected account features require authenticated access.
- Account routes must enforce authorization in backend as well as frontend.

---

## Section 6 — Pending Decisions

| ID | Question | Current status |
|---|---|---|
| PD-01 | Guest temporary-saving policy for Saved Discoveries | Pending; not approved |
| PD-02 | Canonical Phase 2 task numbering for wireframes/technical architecture | Pending |
| PD-03 | Later Saturn-first workspace docs vs later broad MVP scope | Pending formal reconciliation |
| PD-04 | Which external astronomy providers/APIs are approved for MVP | Pending |
| PD-05 | Live versus curated/API-based data policy for specific fields | Pending provider/data matrix |
| PD-06 | Performance target after representative-device baseline | Pending |
| PD-07 | COSMO vector store/provider and RAG corpus | Pending |
| PD-08 | COSMO account conversation persistence details/retention | Recorded general direction; exact provider/schema/retention not complete |
| PD-09 | Privacy-friendly analytics provider/events/consent | Pending |
| PD-10 | Account deletion/export implementation and retention schedule | Pending |
| PD-11 | Quiz mechanics, passing/scoring rules, question sources and answer review | Pending |
| PD-12 | Search relevance implementation and index strategy | Pending |
| PD-13 | Mission MVP boundary: if dedicated missions are not routes, search/save entries must remain unavailable/future | Pending implementation scope reconciliation |
| PD-14 | Google Sign-In remains deferred | Approved deferral; revisit not required unless requested |
| PD-15 | Legal jurisdiction and final Privacy/Terms review | Pending qualified review |

---

## Section 7 — Change History

| Date | Task ID | Previous decision | Updated decision | Reason | Approval status |
|---|---|---|---|---|---|
| 2026-12-19 | 2.1/2.5 scope | Saturn-first workspace MVP and broad features as future in existing documents | Later conversation baseline records a broader Solar System/object/learning/COSMO MVP with additional account features | Conversation decisions supersede older roadmap text for later planning, but formal reconciliation remains needed | Approved later baseline; reconciliation pending |
| 2026-12-19 | 2.5A Saved Discoveries | Planet-only bookmarks under consideration | Both astronomical objects and learning resources; broad item model with MVP-route-only saveability | Personal space should be useful across objects and resources | Approved |
| 2026-12-19 | 2.5A Saved Discoveries | Saved item and progress model unclear | Saved = future exploration; Progress = actual learning activity | Prevent bookmarks and learning activity from being conflated | Approved |
| 2026-12-19 | 2.5A guest save | Not established | Guest temporary-saving policy remains unresolved | Conversation recommendation not yet approved | Pending |
| 2026-12-19 | 2.5B auth | Optional/future accounts in earlier proposed baseline | Guest-first public MVP plus accounts/saved/progress as additional MVP capabilities | Preserve guest access and account persistence in MVP | Approved |
| 2026-12-19 | 2.5 quizzes | Quizzes and quiz results outside some earlier scope | Added to MVP scope | Explicit later scope decision | Approved |
| 2026-12-19 | Auth | Social login considered | Google Sign-In deferred; email/password MVP | Explicit deferral | Approved |
| 2026-12-19 | COSMO voice/avatar | Earlier text only / voice later; robot 2D/3D uncertainty | Text MVP; voice and robot deferred; optional non-animated 2D avatar | Scope correction and deferment | Approved |
| 2026-12-19 | 2.6 numbering | Historical conversation used 2.6 for wireframes | Requested master structure uses 2.5C for wireframes and 2.6 for technical architecture | Two planning numbering systems exist | Pending canonicalization |

---

## Section 8 — Future Scope

### Advanced/future modules

- full mission discovery/detail/timeline/spacecraft/dataset research;
- Deep Space/Galaxy/Nebula/Black Hole/exoplanet exploration;
- full Space Data Lab;
- Mars Rover simulation;
- ML experiments;
- advanced COSMO research assistant;
- COSMO voice input/output;
- 3D AI robot companion;
- multimodal astronomy image analysis.

### Future scope boundaries

- None of these items should appear under “Available now.”
- Future pages should not be active MVP routes.
- Future catalogue entries must not create save/search links to nonexistent MVP detail routes.
- Scientific simulations and illustrative content must be labeled.
- Mission and Rover status/data must not be fabricated.

---

## Section 9 — Backend and Architecture Snapshot

### MVP API groups

- `/api/auth/*`
- `/api/objects/*`
- `/api/lessons/*`
- `/api/quizzes/*`
- `/api/saved/*`
- `/api/progress/*`
- `/api/cosmo/*`
- `/api/contact/*`
- `/api/search/*`
- `/api/sources/*`

### MVP data collections (planning baseline)

- users;
- astronomicalObjects;
- specialized astronomical collections where required;
- lessons/topics;
- quizzes;
- quizAttempts;
- savedDiscoveries;
- learningProgress;
- COSMO conversations (if persistence remains approved);
- sources;
- contactSubmissions.

### Security baseline

- password hashing;
- secure HttpOnly/SameSite session cookies;
- CSRF protection;
- validation/sanitization;
- rate limits;
- authorization/object ownership;
- secrets in environment variables;
- logging without sensitive content;
- account data export/deletion support.

### External data

- curated content default;
- selected live feeds only where justified;
- scheduled ingestion/cache later baseline;
- cached/curated source/date fallback or clear unavailable state.

---

## Section 10 — System Architecture Snapshot

```mermaid
flowchart LR
  U[User/Browser] --> CDN[SPA/CDN]
  CDN --> API[Node/Express REST API]
  API --> AUTH[Session/Auth]
  API --> DB[(MongoDB)]
  API --> CACHE[(Redis optional)]
  API --> RAG[RAG/Prompt Service]
  RAG --> VS[(Vector Store)]
  RAG --> LLM[LLM Provider]
  API --> EXT[Approved External Astronomy APIs]
  CDN --> THREE[Three.js/Static assets]
```

Data Lab is advanced/future. Python notebooks/scripts should not be represented as an implemented MVP Data Lab service.

---

## Section 11 — Document Maintenance Rules

1. Never mark a recommendation as approved without explicit approval.
2. Never silently change an approved decision.
3. Preserve prior versions and add Change History entries when decisions change.
4. Keep MVP/future state explicitly labeled.
5. Update this document after any approved task or scope change.
6. Reconcile new decisions with existing Saturn-first documents.
7. Maintain pending decisions separately.
8. Do not describe repository code or Phase 3 work as complete unless verified.

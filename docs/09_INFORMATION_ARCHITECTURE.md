# COSMOS EXPLORER
## Information Architecture

**Project Name:** Cosmos Explorer  
**Document Type:** Information Architecture  
**Phase:** 1.5 — Sitemap and User Journey  
**Task:** 1.5.1  
**Version:** 1.1  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Define how Cosmos Explorer's information should be organized so users can understand where they are, what they can explore, and how to move between related content.

This task does not define visual styling or coding. It defines the product's information hierarchy and navigation boundaries.

## 2. What Information Architecture Means

**Information Architecture (IA)** is the organization and structure of information inside a product.

It answers:

- What pages or sections exist?
- Which information belongs together?
- Which page is the main entry point?
- How does a user move from one topic to another?
- Which information is part of the MVP and which belongs to the future?

For Cosmos Explorer, IA helps prevent a large astronomy project from becoming a collection of disconnected pages.

## 3. Why This Task Matters

Without a clear IA:

- Users may not know where to start.
- Scientific content may feel disconnected.
- Future modules may accidentally become MVP commitments.
- Navigation may become confusing as the project grows.
- UI, routes, and technical architecture will be harder to design consistently.

A clear IA gives the next tasks a stable structure:

- Sitemap: which pages exist.
- User flows: how users move through those pages.
- Navigation: how links and controls are presented.
- UI/UX: how information is visually arranged.
- Architecture: how frontend routes and data modules are organized.

## 4. Approved MVP Scope

The approved MVP is a focused **Saturn-guided journey** with:

- A basic 3D Saturn visualization.
- Rotation, zoom, and reset controls.
- 4-6 guided, beginner-friendly facts.
- Credible source context for core facts.
- Clear disclosure of visual simplifications.
- A completion summary and replay option.
- Responsive, accessible, and reliable behavior.

The MVP does not include:

- Full Solar System navigation.
- Deep-space exploration.
- Space missions.
- AI assistant.
- Machine learning laboratory.
- Robotics simulation.
- Saved discoveries.
- Personalization.

Basic authentication and profile management are P1 supporting capabilities. They must not block the core Saturn journey.

## 5. IA Principles

### 5.1 MVP-first

Only information required for the approved Saturn journey and P1 supporting account features should be active in the MVP.

### 5.2 Clear entry point

The Home page should explain the product and lead the user to the Saturn journey without presenting unrelated options.

### 5.3 One primary learning path

The main journey should move from Home to Saturn, then through guided facts to completion.

### 5.4 Scientific transparency

Source context and limitations should be easy to find and should not be hidden inside unrelated sections.

### 5.5 Progressive detail

The user should see a simple explanation first and have optional access to source detail.

### 5.6 Future-aware, not future-heavy

Long-term modules may be documented as future branches, but they should not appear as active MVP navigation.

### 5.7 Consistent terminology

Use one term for each concept:

- **Journey:** the guided Saturn learning sequence.
- **Fact:** one source-backed learning step.
- **Source:** the credible reference supporting a fact.
- **Visualization:** the simplified 3D representation.
- **Limitation:** a statement explaining where the visualization is not exact.

## 6. Proposed Information Hierarchy

```mermaid
flowchart TD
    ROOT[Cosmos Explorer] --> HOME[Home]
    ROOT --> SATURN[Saturn Experience]
    ROOT --> SOURCES[Sources]
    ROOT --> ABOUT[About]
    ROOT --> AUTH[Authentication]
    ROOT --> PROFILE[Profile]

    HOME --> START[Start Saturn Journey]
    SATURN --> VIEW[3D Saturn View]
    SATURN --> GUIDE[Guided Facts]
    SATURN --> SUMMARY[Completion Summary]
    GUIDE --> FACT[Individual Fact]
    FACT --> SOURCE[Fact Source Detail]
    FACT --> LIMIT[Visualization Limitation]
    SOURCES --> SOURCE_LIST[Referenced Sources]
    SOURCES --> METHOD[Scientific Review Method]
    ABOUT --> PURPOSE[Project Purpose]
    ABOUT --> APPROACH[Learning and Visualization Approach]
    ABOUT --> LIMITS[Known Limitations]
    AUTH --> LOGIN[Sign In]
    AUTH --> REGISTER[Create Account]
    PROFILE --> PROFILE_FIELDS[Name, Email, Preferences]
```

## 7. Main Navigation Areas

### 7.1 Home

**Purpose:** Explain the MVP and provide a clear start action.

**Contains**

- Short product introduction.
- Saturn journey description.
- A clear "Start Saturn Journey" action.
- A short statement that the 3D visualization is simplified.

**Does not contain**

- Full universe navigation.
- Multiple unrelated modules.
- AI, ML, robotics, or mission promotions.

### 7.2 Saturn Experience

**Purpose:** Provide the core interactive learning journey.

**Contains**

- 3D Saturn visualization.
- Rotate, zoom, and reset controls.
- Guided facts.
- Source link for each core fact.
- Visualization limitation note.
- Completion summary.
- Replay option.

**Hierarchy**

1. Saturn overview.
2. 3D interaction.
3. Guided fact sequence.
4. Source detail when requested.
5. Completion summary.

### 7.3 Sources

**Purpose:** Make scientific source information visible and understandable.

**Contains**

- List of sources used by the MVP.
- Source title and organization.
- What each source supports.
- Review date or maintenance status.
- Scientific review method.

**Boundary**

This section should not become a general astronomy database in the MVP. It only explains the sources used for the Saturn journey.

### 7.4 About

**Purpose:** Explain the project's purpose, approach, and limitations.

**Contains**

- Product purpose.
- Learning approach.
- How the 3D representation is simplified.
- Scientific accuracy and source policy.
- Known MVP limitations.

**Does not contain**

- A roadmap that competes with the current journey.
- Advanced feature promotions.

### 7.5 Authentication and Profile

**Purpose:** Support P1 account access and basic profile preferences without interrupting the core journey.

**Contains**

- Sign-in.
- Account creation.
- Sign-out.
- Basic profile fields.
- Name, email, and preferences.

**Boundary**

- Authentication is optional for the Saturn journey.
- Saved discoveries and learning progress are excluded.
- Profile pages are supporting areas, not primary navigation destinations.

## 8. Supporting Information

Supporting information should remain close to the content that needs it:

| Information | Location |
|---|---|
| 3D control instructions | Saturn Experience |
| Source reference | Near each guided fact |
| Scientific limitation | Near the 3D visualization and source detail |
| Source review method | Sources |
| Project purpose | About |
| MVP limitations | About and Saturn Experience |
| Loading and error recovery | Saturn Experience |

## 9. Module Relationships

### MVP relationships

```mermaid
flowchart LR
    HOME[Home] --> SATURN[Saturn Experience]
    SATURN --> FACTS[Guided Facts]
    FACTS --> SOURCE_DETAIL[Source Detail]
    SOURCE_DETAIL --> SOURCES[Sources Page]
    SATURN --> SUMMARY[Completion Summary]
    SUMMARY --> REPLAY[Replay]
    SUMMARY --> HOME
    ABOUT[About] --> METHOD[Accuracy and Limitations]
    SOURCES --> METHOD
    AUTH[Authentication] --> PROFILE[Profile]
    PROFILE --> SATURN[Saturn Experience]
```

### Relationship rules

- Home leads to Saturn; it does not lead to unrelated modules.
- Saturn owns the guided facts and 3D controls.
- A fact links to source detail.
- Sources provides the broader source list but does not duplicate the complete fact sequence.
- About explains the method and limitations but does not control the learning journey.
- Authentication and profile support account management without controlling the Saturn journey.
- Completion leads to replay or Home.

## 10. Future Platform Branches

The following branches are documented for long-term planning but are not active MVP navigation:

```mermaid
flowchart TD
    FUTURE[Future Cosmos Explorer] --> SOLAR[Solar System Explorer]
    FUTURE --> DEEP[Deep Space Explorer]
    FUTURE --> MISSIONS[Space Missions]
    FUTURE --> LEARN[Space Science Learning]
    FUTURE --> DATA[Astronomy Data Explorer]
    FUTURE --> AI[AI Space Assistant]
    FUTURE --> ML[AI/ML Laboratory]
    FUTURE --> ROBOTICS[Space Robotics Lab]
    FUTURE --> PROFILE[User Profile and Journal]
    FUTURE --> ADMIN[Admin and Content Management]
```

These modules must remain inactive until:

- Their user need is validated.
- Their scope is approved.
- The MVP evidence supports expansion.
- The relevant architecture and data requirements are planned.

## 11. Page Hierarchy

### Level 1: Main areas

- Home
- Saturn Experience
- Sources
- About

### Level 2: Saturn sub-areas

- 3D View
- Guided Facts
- Completion Summary

### Level 3: Supporting detail

- Individual fact
- Source detail
- Visualization limitation
- Scientific review method

## 12. Navigation Rules

1. The Home page has one primary action: start the Saturn journey.
2. Saturn remains the primary active area during the journey.
3. Source detail should allow a clear return to the same fact.
4. Users should not lose their journey position when they inspect a source.
5. Replay should reset the journey predictably.
6. About and Sources should be accessible without interrupting the main journey.
7. Future modules should not appear in the MVP navigation.
8. Error and loading states should remain within the Saturn Experience.

## 13. Content Ownership

| Information area | Owner within the MVP |
|---|---|
| Product introduction | Home |
| Saturn visualization | Saturn Experience |
| Guided learning | Saturn Experience |
| Source references | Saturn Experience and Sources |
| Scientific limitations | Saturn Experience and About |
| Review process | Sources and About |
| Future module descriptions | Future planning only |

## 14. IA Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Sources becomes a general database | MVP scope expands | Limit it to sources used by the Saturn journey |
| About becomes a long roadmap | Users lose focus | Keep it to purpose, method, and limitations |
| Future modules appear as active links | Users expect unavailable features | Keep future modules documented only |
| Source detail breaks journey position | Users lose context | Provide explicit return behavior |
| Navigation becomes too deep | Beginners may get lost | Keep the MVP to three main levels |

## 15. Decision Summary

The approved MVP IA is:

**Home → Saturn Experience → Guided Facts → Source Detail → Completion Summary**

Supporting areas:

- **Sources:** source list and review method.
- **About:** purpose, approach, and limitations.
- **Authentication and Profile:** P1 supporting account and preference management.

Future modules remain documented branches only.

---

## Review Checklist

- [x] The IA follows the approved Saturn-only MVP.
- [x] Home, Saturn, Sources, and About are clearly defined.
- [x] The main hierarchy is easy to understand.
- [x] Source information is connected to guided facts.
- [x] Future modules are not active MVP navigation.
- [x] Module relationships and ownership are clear.
- [x] The structure is simple enough for an independent student developer.

**Status:** Approved.

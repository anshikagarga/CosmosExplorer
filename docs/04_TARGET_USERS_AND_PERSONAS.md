# COSMOS EXPLORER
## Target Users and User Personas

**Project Name:** Cosmos Explorer  
**Document Type:** Target Users and User Personas  
**Version:** 1.0  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Purpose

This document defines the initial target audiences and representative user personas for Cosmos Explorer.

A **target user** is a group of people the product is intended to serve. A **persona** is a fictional, representative profile created from hypotheses about a target group's goals, needs, behaviors, and frustrations. Personas help teams make design decisions, but they are not proof that real users behave in the described way.

Because no user interviews or surveys have been completed, every persona in this document is an initial hypothesis that must be validated.

## 2. Audience Prioritization

| Priority | Audience | Why this group matters | MVP role |
|---|---|---|---|
| Primary | Technology and coding learners | They want to learn astronomy and technology together through an interactive project. | Main design reference for the first usable experience |
| Secondary | Curious beginners and students | They need accessible explanations and a clear learning path. | Support the beginner-friendly experience |
| Secondary | Space enthusiasts | They already have interest and can provide useful feedback on engagement and content depth. | Support exploration and content relevance |

The MVP should not attempt to serve every possible audience equally.

## 3. Primary Persona: Aarav

### Persona summary

**Name:** Aarav  
**Role:** Technology and coding learner  
**Primary status:** Initial hypothesis  
**Design priority:** Primary

### Background

Aarav is learning web development and wants to build projects that are meaningful, visually engaging, and technically useful. Aarav is curious about astronomy but does not have formal astronomy training.

### Current behavior

- Learns by building small projects and experimenting.
- Uses short tutorials, documentation, and examples.
- Wants to understand both the product experience and the technology behind it.
- May stop when an interface is confusing or a concept is explained without enough context.

### Goals

- Explore astronomy through an interactive product.
- Understand basic concepts without advanced scientific prerequisites.
- See how 3D visualization, data, and web technology can be used together.
- Build confidence by completing a clear and useful learning journey.

### Frustrations

- Astronomy explanations may be too technical or disconnected from visual context.
- Tutorials may explain code without explaining why the result matters.
- Long feature lists may make it unclear where to start.
- Static images may not communicate scale, movement, or relationships.

### Needs

- A guided first experience with a clear objective.
- Plain-language explanations with optional detail.
- Interactive controls that are easy to understand.
- Credible scientific sources presented without overwhelming the user.
- A visible connection between astronomy concepts and technology concepts.

### Success for Aarav

Aarav succeeds when they can complete a guided exploration, understand the main concept, and explain how the interactive experience represents the real object or phenomenon.

### Key assumptions to validate

- Aarav wants to learn astronomy through a product-building context.
- Aarav prefers guided exploration over open-ended navigation at first.
- Aarav can understand the MVP without advanced astronomy knowledge.
- Aarav is motivated to return after completing one exploration.

## 4. Secondary Persona: Meera

### Persona summary

**Name:** Meera  
**Role:** Curious beginner and student  
**Primary status:** Initial hypothesis  
**Design priority:** Secondary

### Background

Meera is curious about space and has seen astronomy content in school or online. She wants clear explanations but may not know the vocabulary used in advanced astronomy resources.

### Current behavior

- Searches for answers to specific questions.
- Reads short articles or watches videos.
- May leave when terminology is not explained.
- Compares multiple sources when a topic feels unclear.

### Goals

- Understand a topic in a clear sequence.
- Connect a new idea with familiar concepts.
- Explore objects visually without needing technical knowledge.
- Feel confident that the information is credible.

### Frustrations

- Scientific terms may be introduced without definitions.
- Large numbers and units may be difficult to interpret.
- Different sources may use inconsistent explanations.
- A visual may be impressive but not explain what is important.

### Needs

- Progressive explanation from simple to detailed.
- Definitions for important terms.
- Context for scale, units, and measurements.
- Clear source labels and limitations.

### Success for Meera

Meera succeeds when she can answer a basic question about an object, understand the explanation, and know where to learn more.

### Key assumptions to validate

- Meera prefers a short guided explanation before detailed content.
- Definitions and examples are more useful than dense factual lists.
- Credible source labels increase trust.
- Meera can complete the core journey without a teacher or technical support.

## 5. Secondary Persona: Kabir

### Persona summary

**Name:** Kabir  
**Role:** Space enthusiast  
**Primary status:** Initial hypothesis  
**Design priority:** Secondary

### Background

Kabir already follows space missions, planets, and astronomy news. He is interested in accurate detail and may notice simplifications or incorrect visualizations.

### Current behavior

- Explores multiple astronomy sources.
- Compares mission updates and scientific facts.
- Notices visual and factual inaccuracies.
- Shares interesting discoveries with others.

### Goals

- Explore objects and missions with useful detail.
- Inspect accurate visual representations.
- Discover relevant scientific data and sources.
- Return to the platform for new discoveries.

### Frustrations

- Beginner-only explanations may feel shallow.
- Visualizations may exaggerate scale or motion.
- Data may be presented without source, date, or context.
- Features may prioritize appearance over scientific accuracy.

### Needs

- Accurate and clearly sourced content.
- Optional advanced detail.
- Explicit descriptions of simplifications and limitations.
- Reliable updates for mission and object information.

### Success for Kabir

Kabir succeeds when the product provides a credible, engaging experience that adds useful context without sacrificing accuracy.

### Key assumptions to validate

- Kabir values accuracy more than visual novelty.
- Kabir will use optional advanced detail when available.
- Kabir can identify misleading simplifications.
- Kabir is willing to provide feedback on scientific correctness.

## 6. Persona Priorities for the MVP

The MVP experience should be designed in this order:

1. **Aarav first:** The core journey must be understandable to a technology learner without prior astronomy expertise.
2. **Meera second:** Explanations must remain beginner-friendly and avoid unexplained terminology.
3. **Kabir third:** Scientific accuracy, source context, and limitations must remain visible.

If a design decision conflicts between personas, the primary decision rule is:

**Use the simplest clear explanation that preserves scientific accuracy and gives advanced users a path to more detail.**

## 7. Users Outside the Initial MVP Focus

The MVP should not be optimized first for:

- Professional astronomers.
- Classroom administrators and curriculum planners.
- Users seeking a complete astronomy course.
- Users expecting advanced scientific computation.
- Users requiring fully realistic mission or robotics simulations.
- Young children without adult guidance.

These groups may become important later, but their needs require separate research and design.

## 8. Persona Validation Plan

The personas should be tested through:

1. Short interviews with at least 5 people from the primary audience.
2. A moderated core-journey usability test.
3. Questions about prior astronomy knowledge and learning habits.
4. Observation of where users hesitate or misunderstand terminology.
5. A comparison of what users expected versus what they experienced.
6. A review of whether each persona's goals and frustrations are supported by evidence.

After validation:

- Confirm or revise each persona's goals and frustrations.
- Remove assumptions that are unsupported.
- Add evidence from real users without exposing personal information.
- Update the MVP priorities if user behavior differs from the hypothesis.

## 9. User-Centered Decision Questions

When designing a feature, ask:

1. Does this help Aarav complete and understand the core journey?
2. Does Meera understand the terms and sequence?
3. Does Kabir trust the scientific framing and source context?
4. Does the feature solve a validated problem?
5. Is the feature necessary for the MVP, or is it a future possibility?

---

## Review Checklist

- [x] The target audiences are prioritized clearly.
- [x] Aarav is the primary MVP persona.
- [x] Personas are explicitly identified as hypotheses.
- [x] Goals, frustrations, and needs are specific and useful for decisions.
- [x] The MVP is not designed for every possible audience at once.
- [x] A validation plan exists for replacing assumptions with evidence.

**Status:** Approved.

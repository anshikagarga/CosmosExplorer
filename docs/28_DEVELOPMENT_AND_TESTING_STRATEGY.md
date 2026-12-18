# COSMOS EXPLORER
## Development and Testing Strategy

**Project Name:** Cosmos Explorer  
**Document Type:** Development and Testing Strategy  
**Phase:** 1.8 — Technical Design and Project Setup  
**Task:** 1.8.5  
**Version:** 1.0  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Define how Cosmos Explorer will be developed, tested, reviewed, and considered complete.

The strategy covers:

- Development approach.
- Feature-wise implementation.
- Unit, integration, API, UI, and E2E testing.
- Responsive and cross-browser testing.
- Scientific data verification.
- 3D performance checks.
- Definition of done.

## 2. Development Approach

The MVP will use a **build then test with focused tests** approach:

1. Implement a small feature slice.
2. Run local checks.
3. Add focused tests for critical behavior.
4. Verify the UI and API.
5. Review against acceptance criteria.
6. Commit the completed slice.

This is not a reason to defer testing until the end. Critical behavior should be tested during implementation.

## 3. Feature Implementation Order

The implementation order follows the approved MVP:

1. Frontend foundation and shared layout.
2. Backend foundation and health endpoint.
3. Database connection and initial models.
4. Saturn content API.
5. Source API.
6. Saturn 3D scene and controls.
7. Guided facts.
8. Source detail and exact return.
9. Completion and replay.
10. Authentication.
11. Profile.
12. Loading, error, and empty states.
13. Accessibility and responsive review.
14. End-to-end validation.

Authentication and profile are P1 and must not block the core Saturn journey.

## 4. Test Pyramid

```mermaid
flowchart TD
    E2E[E2E user journeys] --> INTEGRATION[API and integration tests]
    INTEGRATION --> COMPONENT[Component tests]
    COMPONENT --> UNIT[Unit tests]
```

### Unit tests

Test:

- Validation utilities.
- Formatting helpers.
- State utilities.
- Service rules.
- Authentication helpers.
- Pagination utilities.

### Component tests

Test:

- Fact navigation.
- Scene controls.
- Source links.
- Loading and error states.
- Profile form validation.
- Mobile menu behavior.

### Integration tests

Test:

- Frontend API hooks with a test server.
- Backend controllers with services and repositories.
- Database behavior using a test database.
- Authentication and profile flows.

### API tests

Test:

- Request validation.
- Success responses.
- Error envelopes.
- Status codes.
- Authorization.
- Rate limits.
- External provider failure.
- Cache behavior.

### E2E tests

Test:

- Full Saturn journey.
- Source detail and exact return.
- Completion and replay.
- Authentication and profile.
- Error recovery.
- Responsive behavior.

## 5. Frontend Testing Strategy

### Unit and component tests

Use Vitest and Testing Library.

Test:

- User-visible output.
- Button behavior.
- Fact progression.
- Source return state.
- Form validation.
- Accessible labels.
- Loading and error states.
- Keyboard interaction.

Avoid tests that only verify implementation details.

### 3D tests

Automated tests should verify:

- Scene mounts without a fatal error.
- Controls invoke the expected state changes.
- Reset restores the default view.
- Loading and error states render.

Visual quality should be reviewed manually because automated DOM tests cannot prove a 3D scene looks correct.

### Responsive tests

Test at:

- 390 px mobile width.
- 768 px tablet width.
- 1440 px desktop width.

Verify:

- No horizontal scrolling.
- Controls remain visible.
- Fact text remains readable.
- Source return remains accessible.
- Mobile menu behavior works.

## 6. Backend Testing Strategy

### Unit tests

Test:

- Auth service rules.
- Profile validation.
- Fact ordering.
- Source normalization.
- Pagination.
- Error mapping.

### Integration tests

Test:

- Routes and controllers.
- Database repositories.
- Authentication middleware.
- Profile ownership.
- Source and fact relationships.

### Database tests

Use a separate test database.

Test:

- Required fields.
- Unique indexes.
- Published fact rules.
- Profile updates.
- Source-fact relationships.
- Password hash exclusion.

Never use production data in automated tests.

## 7. API Testing Strategy

For every endpoint:

1. Success response.
2. Validation failure.
3. Authentication failure.
4. Authorization failure.
5. Not-found response.
6. Rate-limit response.
7. Standard error envelope.
8. Unexpected server failure.

Additional checks:

- JWT expiry.
- Refresh-token rotation.
- Reuse detection.
- External provider failure.
- Cache hit and cache miss.
- Cursor pagination behavior.

## 8. Cross-Browser Testing

Supported browsers:

- Chrome.
- Firefox.
- Edge.

For each browser:

- Complete the primary Saturn journey.
- Operate rotate, zoom, and reset.
- Navigate facts.
- Open and return from source detail.
- Complete replay.
- Test the mobile layout.
- Verify keyboard navigation.
- Verify no console-level fatal errors.

Chrome remains the primary development browser.

## 9. Accessibility Testing

The MVP must meet WCAG 2.1 AA.

Checks:

- Keyboard-only journey.
- Visible focus.
- Semantic headings.
- Accessible labels.
- Screen-reader announcements.
- Contrast.
- Text scaling.
- Reduced-motion behavior.
- No hover-only essential actions.
- Source return focus restoration.

Automated accessibility checks may identify issues but do not replace manual keyboard and screen-reader checks.

## 10. Scientific Data Verification

Every core fact follows a source review checklist:

1. Identify the claim.
2. Find a credible source.
3. Confirm the source organization and date.
4. Confirm the claim in the source.
5. Record the source URL.
6. Identify simplifications or uncertainties.
7. Review the explanation for misleading precision.
8. Mark the fact as approved or return it for revision.

### Verification record

Each fact must record:

- Source organization.
- Source title.
- Source URL.
- Publication or update date.
- Reviewer.
- Review date.
- Status.
- Known limitations.

No fact is published with an unresolved factual error.

## 11. 3D Performance Strategy

### Performance gates

The MVP passes when:

- Meaningful content appears within 3 seconds on a standard broadband connection.
- The 3D scene remains at a stable 30 FPS on the approved target device.
- Interaction does not freeze or produce repeated long frames.
- Loading and error states remain usable.

### Performance checks

- Measure initial load.
- Measure 3D scene initialization.
- Measure frame stability during rotation and zoom.
- Check bundle size.
- Check texture and asset size.
- Check memory growth during repeated interactions.
- Test on a typical laptop rather than only a high-end device.

### Optimization rules

- Load 3D code only where needed.
- Use appropriately sized assets.
- Avoid unnecessary animation.
- Remove unused models or textures.
- Reuse scene resources.
- Do not optimize before measuring.

## 12. Security Testing

Security tests include:

- Password hashing.
- Invalid credentials.
- JWT expiry.
- Invalid JWT signature.
- Protected route authorization.
- Profile ownership.
- Refresh-token rotation.
- Refresh-token reuse detection.
- XSS-safe rendering.
- CSRF protections.
- Rate limits.
- Secret exposure checks.
- Log redaction.

## 13. Definition of Done

A feature is done when:

- It satisfies the approved acceptance criteria.
- It follows the approved architecture.
- It is responsive.
- It is keyboard-operable.
- It has focused tests.
- It has no unresolved critical defect.
- It has no unresolved critical accessibility blocker.
- It handles loading and error states.
- It has appropriate documentation.
- It is reviewed through a pull request.
- It does not introduce unapproved scope.

## 14. MVP Release Testing Sequence

1. Run lint and unit tests.
2. Run backend integration and API tests.
3. Run frontend component tests.
4. Run database validation tests.
5. Run the critical E2E journey.
6. Run browser matrix checks.
7. Run responsive checks.
8. Run accessibility checks.
9. Run scientific source review.
10. Run 3D performance checks.
11. Run security tests.
12. Review the diff and known limitations.
13. Run production smoke tests.

## 15. Defect Severity

| Severity | Definition | Release rule |
|---|---|---|
| Critical | Blocks core journey, exposes secrets, or causes unsafe data behavior | Must be fixed |
| High | Major usability or reliability failure | Must be fixed before release |
| Medium | Limited but meaningful defect | Fix or document with approval |
| Low | Minor visual or convenience issue | Can be deferred |

Only critical and high defects are release blockers for the MVP.

## 16. Testing Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Tests verify implementation instead of behavior | False confidence | Use user-visible assertions |
| 3D performance is tested only on a strong device | Poor real-user experience | Test on a typical laptop |
| Scientific facts are not reviewed | Trust decreases | Require source checklist |
| Cross-browser checks are skipped | Browser-specific failure | Run the required browser matrix |
| Tests are added only at the end | Defects become expensive | Add focused tests during implementation |
| Test database contains production data | Privacy and invalid results | Use isolated test data |

---

## Review Checklist

- [x] Development follows a focused feature slice approach.
- [x] Unit, component, integration, API, UI, and E2E tests are defined.
- [x] Chrome, Firefox, and Edge are included.
- [x] Scientific source review is required for every fact.
- [x] 3D performance gates include load and 30 FPS stability.
- [x] Accessibility and security tests are included.
- [x] Definition of done is measurable.
- [x] Release testing sequence is practical.

**Status:** Approved.

# COSMOS EXPLORER
## Security and Data Flow Planning

**Project Name:** Cosmos Explorer  
**Document Type:** Security and Data Flow Planning  
**Phase:** 1.7 — System Architecture  
**Task:** 1.7.6  
**Version:** 1.0  
**Status:** Approved  
**Last Updated:** 2026-12-11

---

## 1. Task Objective

Identify the MVP security risks and define practical controls for authentication, authorization, input validation, secrets, privacy, external integrations, logging, and data flow.

**Security** is the practice of reducing the chance that a system:

- Exposes confidential data.
- Allows unauthorized actions.
- Processes malicious input.
- Loses integrity.
- Becomes unavailable.

## 2. Security Principles

1. Keep secrets on the server.
2. Validate every input on the server.
3. Allow only the minimum required permissions.
4. Keep the core Saturn journey independent from authentication.
5. Protect profile data and credentials.
6. Log operational details without sensitive values.
7. Fail safely and clearly.
8. Avoid security controls that add unnecessary MVP complexity.

## 3. Trust Boundaries

```mermaid
flowchart LR
    USER[User Browser] --> FRONTEND[React Frontend]
    FRONTEND --> API[Backend API]
    API --> DB[(Database)]
    API --> PROVIDER[External Astronomy API]

    subgraph BrowserTrust[Browser Boundary]
        FRONTEND
    end

    subgraph ServerTrust[Server Boundary]
        API
    end

    subgraph DataTrust[Data Boundary]
        DB
    end

    subgraph ExternalTrust[External Boundary]
        PROVIDER
    end
```

### Browser boundary

The browser may contain:

- UI state.
- Journey state.
- Non-sensitive profile display data.
- Secure cookies.

The browser must not contain:

- Database credentials.
- Provider API keys.
- Server signing secrets.
- Passwords.
- Raw authentication secrets.

### Server boundary

The server contains:

- JWT signing secrets.
- Refresh-token secrets.
- Database credentials.
- External API credentials.
- Authentication rules.
- Validation and authorization logic.

### Database boundary

The database contains:

- Account records.
- Password hashes.
- Basic profile fields.
- Source and content metadata.

Direct public access is prohibited.

## 4. Authentication Design

### Access token

- Format: JWT.
- Lifetime: 60 minutes.
- Storage: HTTP-only secure cookie.
- Scope: approved authenticated APIs.
- Signature: server-side secret or asymmetric key.
- Claims: subject, issued-at, expiry, issuer, audience.

### Refresh token

- Storage: HTTP-only secure cookie.
- Rotation: enabled.
- One-time use: required.
- Server-side state: track the current token version or identifier.
- Revoke on logout or suspicious reuse.

### Cookie settings

| Setting | Required value |
|---|---|
| `HttpOnly` | Yes |
| `Secure` | Yes in production |
| `SameSite` | `Lax` or stricter after CSRF review |
| `Path` | Restricted to API routes |
| `Max-Age` | Matches the token lifetime |

### Authentication flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant API
    participant Auth
    participant DB

    User->>Frontend: Sign in
    Frontend->>API: Credentials
    API->>Auth: Validate credentials
    Auth->>DB: Read account
    DB-->>Auth: Account record
    Auth-->>API: Access and refresh tokens
    API-->>Frontend: HTTP-only secure cookies
    Frontend-->>User: Signed-in state
```

### Refresh flow

```mermaid
sequenceDiagram
    participant Frontend
    participant API
    participant Auth
    participant DB

    Frontend->>API: Refresh request with secure cookie
    API->>Auth: Validate refresh token
    Auth->>DB: Verify token version
    DB-->>Auth: Valid token record
    Auth-->>API: New access token and rotated refresh token
    API-->>Frontend: Replace secure cookies
```

If refresh-token reuse is detected:

- Revoke the affected token family.
- Require sign-in again.
- Record a security event without personal content.

## 5. Authorization

The MVP uses simple ownership rules:

- A user may read their own profile.
- A user may update only their own allowed profile fields.
- A user may not read or change another user's account.
- Public Saturn and source content does not require authentication.
- Authentication cannot block the core Saturn journey.

### Authorization checks

Every protected endpoint must:

1. Verify the access token.
2. Confirm the subject.
3. Confirm the requested resource belongs to the subject.
4. Validate allowed fields.
5. Return `403` when the user is authenticated but not permitted.

## 6. Input Validation

Validation occurs:

- In the frontend for immediate feedback.
- On the server as the security boundary.
- In the database schema as a final constraint.

### Required validation

| Data | Validation |
|---|---|
| Email | Valid format, normalized, unique |
| Password | Documented length and complexity policy |
| Name | 1-80 characters |
| Preferences | Approved enum values and types |
| Slug | Lowercase, allowed characters |
| Cursor | Opaque valid format |
| Pagination limit | Bounded integer |
| Source URL | Valid HTTPS URL |
| JWT | Signature, expiry, issuer, audience |

### Injection prevention

- Use parameterized database operations.
- Do not construct queries from raw strings.
- Escape output when rendering user-controlled text.
- Avoid unsafe HTML rendering.
- Validate and normalize request bodies.

## 7. XSS Protection

**XSS** means malicious script code executes in a user's browser.

Controls:

- Render user content safely.
- Avoid `innerHTML` or unsafe rendering.
- Sanitize only where HTML is explicitly required.
- Use HTTP-only cookies for tokens.
- Apply a restrictive Content Security Policy.
- Validate profile fields.

The MVP should not accept rich text in profile fields.

## 8. CSRF Protection

**CSRF** means a malicious site tricks a user's browser into sending an authenticated request.

Controls:

- Use `SameSite` cookies.
- Use an Origin or Referer check for state-changing requests.
- Use a CSRF token if cookie-based authentication requires it.
- Avoid unsafe cross-origin CORS configuration.
- Reject unexpected origins.

The exact CSRF strategy should be tested during implementation.

## 9. Secrets and Environment Variables

### Server secrets

- JWT signing secret.
- Refresh-token signing secret.
- Database connection URI.
- External astronomy API key.
- Session-related secrets.

### Rules

- Store secrets in environment variables or a secure secret manager.
- Never commit secrets to Git.
- Never expose secrets to frontend bundles.
- Use different secrets for development and production.
- Rotate exposed secrets immediately.
- Grant least-privilege database and provider access.

### Environment files

- `.env` files are local and ignored by Git.
- A safe `.env.example` documents variable names without values.
- Production secrets are supplied through the deployment platform.

## 10. External API Security

The backend external API adapter must:

- Keep provider credentials server-side.
- Use HTTPS.
- Validate provider responses.
- Apply timeout limits.
- Apply rate limits.
- Normalize responses.
- Avoid trusting provider data without validation.
- Log provider status without API keys.
- Use approved fallback metadata only.

The frontend never calls the provider directly.

## 11. Data Privacy

### Collected MVP data

- Email.
- Password hash.
- Name.
- Preferences.
- Essential anonymous usage events.

### Privacy rules

- Collect only approved data.
- Do not collect unnecessary personal information.
- Do not store raw passwords.
- Do not log authorization headers or cookies.
- Do not log full request bodies containing credentials.
- Provide a clear privacy notice before launch.
- Define account deletion behavior before production.

### Data minimization

The profile is limited to:

- Name.
- Email.
- Preferences.

Saved discoveries and learning history remain outside the MVP.

## 12. Rate Limiting

Rate limits protect authentication and public endpoints from abuse.

| Endpoint group | Initial limit |
|---|---|
| Register | 5 per 10 minutes per IP |
| Login | 10 per 10 minutes per IP |
| Refresh | 20 per minute per cookie/session |
| Profile | 60 per minute per user |
| Public content | 120 per minute per IP |
| Source detail | 60 per minute per IP |

When a limit is exceeded:

- Return `429`.
- Include a safe retry message.
- Do not reveal account existence.

## 13. CORS and Network Security

### CORS

- Allow only approved frontend origins.
- Do not use wildcard origins with credentials.
- Explicitly allow required methods and headers.
- Reject unknown origins.

### HTTPS

- Require HTTPS in production.
- Redirect HTTP to HTTPS.
- Use secure cookies only over HTTPS.
- Set appropriate security headers.

## 14. Security Headers

The MVP should apply:

- Content Security Policy.
- `X-Content-Type-Options: nosniff`.
- `Referrer-Policy`.
- `Permissions-Policy`.
- Frame protection or CSP `frame-ancestors`.
- HSTS in production.

Exact policy values must be tested with the 3D and external source integrations.

## 15. Logging and Monitoring

### Log

- Request ID.
- Route.
- Status code.
- Latency.
- Safe error code.
- Authentication failure category.
- Provider failure category.
- Rate-limit events.

### Do not log

- Passwords.
- Access tokens.
- Refresh tokens.
- Cookies.
- API keys.
- Full sensitive request bodies.
- Unnecessary personal profile data.

### Monitoring

Monitor:

- Authentication failure spikes.
- Refresh-token reuse.
- API error rates.
- Database availability.
- External provider failures.
- Unusual request volume.

## 16. Data Flow Security

```mermaid
flowchart TD
    USER[User] -->|Validated input| FRONTEND[Frontend]
    FRONTEND -->|HTTPS and secure cookies| API[Backend API]
    API -->|Validated request| AUTH[Auth and Authorization]
    AUTH -->|Least-privilege access| DB[(Database)]
    API -->|Server-side key| PROVIDER[External API]
    PROVIDER -->|Validated response| API
    API -->|Safe response| FRONTEND
    FRONTEND -->|Rendered text| USER
```

Security controls occur at every boundary:

- Browser input.
- API transport.
- Authentication.
- Authorization.
- Database access.
- Provider integration.
- Response rendering.

## 17. Threats and Mitigations

| Threat | Impact | Mitigation |
|---|---|---|
| XSS steals tokens | Account compromise | HTTP-only cookies, CSP, safe rendering |
| CSRF changes profile | Unauthorized update | SameSite, Origin checks, CSRF controls |
| Credential stuffing | Account takeover | Rate limits, safe errors, password policy |
| Refresh-token reuse | Session compromise | Rotation and token-family revocation |
| SQL or NoSQL injection | Unauthorized data access | Parameterized queries and validation |
| Secret leakage | Provider or database compromise | Environment variables, Git ignore, rotation |
| API abuse | Service disruption | Rate limits and monitoring |
| Provider response manipulation | Incorrect source content | Validation and approved fallback |
| Excessive logging | Privacy breach | Redaction and log review |

## 18. Security Acceptance Criteria

The MVP is secure enough for release when:

- Authentication and refresh flows are tested.
- Tokens are not stored in localStorage.
- Protected routes enforce authorization.
- Input validation exists at all boundaries.
- Secrets are absent from source code and frontend bundles.
- CORS and security headers are configured.
- Rate limits are active.
- Sensitive values are excluded from logs.
- Provider failures are handled safely.
- Account and profile data are minimized.

---

## Review Checklist

- [x] Authentication uses HTTP-only secure cookies and rotating refresh tokens.
- [x] Access-token lifetime is 60 minutes.
- [x] Authorization protects profile resources.
- [x] Input validation covers user and API data.
- [x] XSS, CSRF, injection, and secret leakage controls are defined.
- [x] External API keys remain server-side.
- [x] Privacy and logging rules are clear.
- [x] Rate limits and security headers are defined.
- [x] Security acceptance criteria are measurable.

**Status:** Approved.
